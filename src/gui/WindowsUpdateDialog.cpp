// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/WindowsUpdateDialog.h"
#include <QBuffer>
#include <QCryptographicHash>
#include <QDialog>
#include <QDialogButtonBox>
#include <QDir>
#include <QEventLoop>
#include <QFile>
#include <QFileInfo>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QLabel>
#include <QMessageBox>
#include <QNetworkAccessManager>
#include <QNetworkReply>
#include <QNetworkRequest>
#include <QProgressBar>
#include <QRegularExpression>
#include <QTemporaryDir>
#include <QTimer>
#include <QVBoxLayout>
#include <QVersionNumber>
#include <QCoreApplication>
#include <QSettings>
#include <optional>
#ifdef Q_OS_WIN
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#include <shellapi.h>
#endif

namespace WindowsUpdate
{
namespace
{
QString tr(const char *text) { return QCoreApplication::translate("WindowsUpdate", text); }
const QString repository = QStringLiteral("https://github.com/username227/qBittorrent-remote");
constexpr qint64 MaxInstaller = 512LL * 1024 * 1024;
constexpr qint64 MaxMetadata = 8LL * 1024 * 1024;

struct Version
{
    QVersionNumber number;
    int stage = 0; // development < beta < stable
    int beta = 0;
    QString label;
};

std::optional<Version> version(const QString &text, bool local)
{
    static const QRegularExpression pattern(QStringLiteral(
        "\\Av?(0|[1-9][0-9]{0,5})\\.(0|[1-9][0-9]{0,5})\\.(0|[1-9][0-9]{0,5})(?:-(beta)(?:\\.(0|[1-9][0-9]{0,5}))?)?\\z"));
    QString value = text;
    bool dev = false;
    if (local)
    {
        const auto pos = value.indexOf(QStringLiteral("-dev ("));
        if (pos >= 0 && value.endsWith(QLatin1Char(')')))
        {
            value.truncate(pos);
            dev = true;
        }
    }
    const auto m = pattern.match(value);
    if (!m.hasMatch()) return {};
    Version result;
    result.number = QVersionNumber(m.captured(1).toInt(), m.captured(2).toInt(), m.captured(3).toInt());
    result.stage = dev ? 0 : (m.captured(4).isEmpty() ? 2 : 1);
    result.beta = m.captured(5).toInt();
    result.label = value.startsWith(QLatin1Char('v')) ? value.mid(1) : value;
    return result;
}

bool newer(const Version &a, const Version &b)
{
    if (a.number != b.number) return a.number > b.number;
    if (a.stage != b.stage) return a.stage > b.stage;
    return a.beta > b.beta;
}

struct Transfer
{
    bool success = false;
    bool cancelled = false;
    QString error;
};

// Bounded streaming reads and normal HTTPS verification. The dedicated
// network manager never shares a remote server's cookies or credentials.
Transfer get(QWidget *parent, QNetworkAccessManager &network, const QUrl &url,
             QIODevice &output, qint64 limit, qint64 expected, QCryptographicHash *hash,
             const QString &label)
{
    QDialog progress(parent);
    progress.setWindowTitle(tr("qBittorrent Remote updates"));
    progress.setWindowModality(Qt::ApplicationModal);
    auto *layout = new QVBoxLayout(&progress);
    layout->addWidget(new QLabel(label, &progress));
    auto *bar = new QProgressBar(&progress);
    bar->setRange(0, expected > 0 ? 100 : 0);
    layout->addWidget(bar);
    auto *buttons = new QDialogButtonBox(QDialogButtonBox::Cancel, &progress);
    layout->addWidget(buttons);
    QObject::connect(buttons, &QDialogButtonBox::rejected, &progress, &QDialog::reject);

    QNetworkRequest request(url);
    request.setAttribute(QNetworkRequest::RedirectPolicyAttribute, QNetworkRequest::NoLessSafeRedirectPolicy);
    request.setAttribute(QNetworkRequest::CookieLoadControlAttribute, QNetworkRequest::Manual);
    request.setAttribute(QNetworkRequest::CookieSaveControlAttribute, QNetworkRequest::Manual);
    request.setTransferTimeout(30000);
    request.setRawHeader("User-Agent", "qBittorrent-Remote");
    if (url.host() == QLatin1String("api.github.com"))
    {
        request.setRawHeader("Accept", "application/vnd.github+json");
        request.setRawHeader("X-GitHub-Api-Version", "2022-11-28");
    }
    auto *reply = network.get(request);
    reply->setReadBufferSize(128 * 1024);
    QEventLoop loop;
    QTimer deadline;
    deadline.setSingleShot(true);
    Transfer result;
    qint64 received = 0;
    auto consume = [&] {
        if (result.cancelled || !result.error.isEmpty()) return;
        while (reply->bytesAvailable() > 0)
        {
            const auto data = reply->read(64 * 1024);
            if (data.isEmpty()) break;
            if (data.size() > limit - received || output.write(data) != data.size())
            {
                result.error = tr("Download exceeded its allowed size or could not be written.");
                reply->abort();
                return;
            }
            if (hash) hash->addData(data);
            received += data.size();
            if (expected > 0) bar->setValue(int(received * 100 / expected));
        }
    };
    QObject::connect(reply, &QNetworkReply::readyRead, &progress, consume);
    QObject::connect(reply, &QNetworkReply::finished, &loop, &QEventLoop::quit);
    QObject::connect(&progress, &QDialog::rejected, &loop, [&] {
        result.cancelled = true;
        reply->abort();
    });
    QObject::connect(&deadline, &QTimer::timeout, &loop, [&] {
        result.error = tr("The update request timed out.");
        reply->abort();
    });
    progress.show();
    deadline.start(expected > 0 ? 15 * 60 * 1000 : 2 * 60 * 1000);
    if (!reply->isFinished()) loop.exec();
    consume();
    if (!result.cancelled && result.error.isEmpty())
    {
        if (reply->error() != QNetworkReply::NoError)
            result.error = reply->errorString();
        else if (reply->attribute(QNetworkRequest::HttpStatusCodeAttribute).toInt() != 200
                 || reply->url().scheme() != QLatin1String("https"))
            result.error = tr("The update server returned an unexpected response.");
        else if (expected > 0 && received != expected)
            result.error = tr("The downloaded installer size does not match its release asset.");
        else
            result.success = true;
    }
    progress.hide();
    QObject::disconnect(reply, nullptr, &progress, nullptr);
    reply->deleteLater();
    return result;
}

void warning(QWidget *parent, const QString &message)
{
    QMessageBox::warning(parent, tr("Check for Updates"), message);
}
}

bool check(QWidget *parent, const QString &currentVersion, QNetworkAccessManager &network,
           const LaunchInstaller &launch)
{
    const auto current = version(currentVersion, true);
    if (!current)
    {
        warning(parent, tr("This build has an unrecognized version. Check the project releases manually."));
        return false;
    }
    QBuffer metadata;
    metadata.open(QIODevice::ReadWrite);
    const auto listing = get(parent, network,
        QUrl(QStringLiteral("https://api.github.com/repos/username227/qBittorrent-remote/releases?per_page=100")),
        metadata, MaxMetadata, -1, nullptr, tr("Checking GitHub for updates..."));
    if (!listing.success)
    {
        if (!listing.cancelled) warning(parent, listing.error);
        return false;
    }

    QJsonParseError parseError;
    const auto document = QJsonDocument::fromJson(metadata.data(), &parseError);
    if (parseError.error != QJsonParseError::NoError || !document.isArray())
    {
        warning(parent, tr("GitHub returned an invalid release list."));
        return false;
    }
    std::optional<Version> selected;
    QJsonObject release;
    for (const auto &entry : document.array())
    {
        const auto candidate = entry.toObject();
        if (!candidate.value("draft").isBool() || candidate.value("draft").toBool()
            || !candidate.value("prerelease").isBool()) continue;
        const auto v = version(candidate.value("tag_name").toString(), false);
        if (!v || (candidate.value("prerelease").toBool() != (v->stage == 1))
            || (current->stage == 2 && v->stage != 2)
            || !newer(*v, *current)) continue;
        if (!selected || newer(*v, *selected))
        {
            selected = v;
            release = candidate;
        }
    }
    if (!selected)
    {
        QMessageBox::information(parent, tr("Check for Updates"), tr("No newer compatible release was found."));
        return false;
    }
    const QString name = QStringLiteral("qBittorrent-Remote-%1-Windows-x64-Setup.exe").arg(selected->label);
    const QString expectedUrl = repository + QStringLiteral("/releases/download/")
        + release.value("tag_name").toString() + QLatin1Char('/') + name;
    QJsonObject asset;
    int matches = 0;
    for (const auto &entry : release.value("assets").toArray())
    {
        const auto a = entry.toObject();
        if (a.value("name").toString() == name)
        {
            ++matches;
            asset = a;
        }
    }
    static const QRegularExpression digestPattern(QStringLiteral("\\Asha256:([a-fA-F0-9]{64})\\z"));
    const auto digest = digestPattern.match(asset.value("digest").toString());
    const auto size = asset.value("size").toInteger(-1);
    if (matches != 1 || asset.value("state").toString() != QLatin1String("uploaded")
        || asset.value("browser_download_url").toString() != expectedUrl
        || !digest.hasMatch() || size <= 0 || size > MaxInstaller)
    {
        warning(parent, tr("Version %1 is available, but its Windows installer or SHA-256 digest is missing or invalid. No installer was downloaded.").arg(selected->label));
        return false;
    }
    if (QMessageBox::question(parent, tr("Update available"),
            tr("Version %1 is available (installed: %2). Download the Windows installer and verify its GitHub SHA-256 digest?")
                .arg(selected->label, currentVersion),
            QMessageBox::Yes | QMessageBox::No, QMessageBox::No) != QMessageBox::Yes)
        return false;

    QTemporaryDir temp(QDir::tempPath() + QStringLiteral("/qbt-remote-update-XXXXXX"));
    const QString path = temp.filePath(name);
    QFile file(path);
    if (!temp.isValid() || !file.open(QIODevice::WriteOnly | QIODevice::NewOnly))
    {
        warning(parent, tr("Could not create a temporary installer file."));
        return false;
    }
    QCryptographicHash hash(QCryptographicHash::Sha256);
    const auto download = get(parent, network, QUrl(expectedUrl), file, size, size, &hash,
        tr("Downloading and verifying the Windows installer..."));
    const bool written = file.flush();
    file.close();
    if (!download.success)
    {
        if (!download.cancelled) warning(parent, download.error);
        return false;
    }
    if (!written || hash.result().toHex() != digest.captured(1).toLatin1().toLower())
    {
        warning(parent, tr("Installer verification failed. Nothing will be executed."));
        return false;
    }
    if (QMessageBox::question(parent, tr("Install update"),
            tr("The installer matches the published SHA-256 digest. Close qBittorrent Remote and start the installer? Remote torrents will continue running. Windows may display its usual publisher and elevation warnings."),
            QMessageBox::Yes | QMessageBox::No, QMessageBox::No) != QMessageBox::Yes)
        return false;

    // On Windows prevent another writer or deletion while checking and
    // invoking the file, including the time spent in the elevation prompt.
#ifdef Q_OS_WIN
    const auto nativePath = QDir::toNativeSeparators(path).toStdWString();
    const HANDLE guard = CreateFileW(nativePath.c_str(), GENERIC_READ, FILE_SHARE_READ,
                                     nullptr, OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (guard == INVALID_HANDLE_VALUE)
    {
        warning(parent, tr("Could not protect the downloaded installer for verification."));
        return false;
    }
#endif
    QFile verified(path);
    QCryptographicHash finalHash(QCryptographicHash::Sha256);
    const bool matchesHash = verified.open(QIODevice::ReadOnly) && verified.size() == size
        && finalHash.addData(&verified) && finalHash.result().toHex() == digest.captured(1).toLatin1().toLower();
    verified.close();
    QString error;
    const bool started = matchesHash && launch(path, error);
#ifdef Q_OS_WIN
    CloseHandle(guard);
#endif
    if (!matchesHash)
    {
        warning(parent, tr("The downloaded installer changed after verification."));
        return false;
    }
    if (!started)
    {
        warning(parent, error.isEmpty() ? tr("The installer could not be started.") : error);
        return false;
    }
    // Setup is a separate process and still needs the file.
    temp.setAutoRemove(false);
    return true;
}

#ifdef Q_OS_WIN
namespace
{
QString registeredPath(const QString &root)
{
    QSettings key(root + QStringLiteral("\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\qBittorrent Remote"),
                  QSettings::Registry64Format);
    if (key.value(QStringLiteral("DisplayName")).toString() != QLatin1String("qBittorrent Remote")) return {};
    return key.value(QStringLiteral("InstallLocation")).toString();
}
}

QString installedScope()
{
    const QString actual = QFileInfo(QCoreApplication::applicationDirPath()).canonicalFilePath();
    const auto matches = [&](const QString &root) {
        const QString path = registeredPath(root);
        return !path.isEmpty() && !actual.isEmpty()
            && QFileInfo(path).canonicalFilePath().compare(actual, Qt::CaseInsensitive) == 0
            && QFileInfo(QDir(path).filePath(QStringLiteral("Uninstall.exe"))).isFile();
    };
    const bool user = matches(QStringLiteral("HKEY_CURRENT_USER"));
    const bool machine = matches(QStringLiteral("HKEY_LOCAL_MACHINE"));
    if (user == machine) return {};
    return user ? QStringLiteral("CurrentUser") : QStringLiteral("AllUsers");
}

bool launchInstaller(const QString &file, const QString &scope, QString &error)
{
    if (scope.isEmpty() || scope != installedScope())
    {
        error = tr("The existing installation could not be verified. Download the installer manually.");
        return false;
    }
    const QString directory = QDir::toNativeSeparators(QCoreApplication::applicationDirPath());
    if (directory.contains(QLatin1Char('"')))
    {
        error = tr("The existing installation path is invalid.");
        return false;
    }
    const QString parameters = QStringLiteral("/%1 /UpdateExisting=\"%2\"").arg(scope, directory);
    const auto nativeFile = QDir::toNativeSeparators(file).toStdWString();
    const auto nativeArgs = parameters.toStdWString();
    SHELLEXECUTEINFOW info{};
    info.cbSize = sizeof(info);
    info.fMask = SEE_MASK_NOCLOSEPROCESS;
    info.lpVerb = L"open";
    info.lpFile = nativeFile.c_str();
    info.lpParameters = nativeArgs.c_str();
    info.nShow = SW_SHOWNORMAL;
    if (!ShellExecuteExW(&info))
    {
        error = tr("Windows did not start the installer (error %1).").arg(qulonglong(GetLastError()));
        return false;
    }
    if (info.hProcess) CloseHandle(info.hProcess);
    return true;
}
#endif
}
