#!/usr/bin/env python3
"""One-off, development-only translation batch for PR 208.
Model inference takes place on the runner; no application strings are sent to
a translation API. Never run model-generated text as code.
"""
import argparse
import collections
import copy
import functools
import json
import os
from pathlib import Path
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET

LOCALES = ("de", "fr", "es", "pt_BR", "it", "ru", "pl", "zh_CN", "zh_TW", "ja", "ko", "tr")
MODEL = "facebook/m2m100_418M"
REVISION = "55c2e61bbf05dfb8d7abccdc3fae6fc8512fd636"
UPSTREAM = "f3cfbccd42dc07e7aa174b525f6d6dfd2d0595a0"
PREFIX = "qbittorrent-remote_"
PLACEHOLDER = re.compile(r"%(?:L?\d+|L?n|%)")
TAG = re.compile(r"</?[A-Za-z][^<>]*>")
MNEMONIC = re.compile(r"(?<!&)&(?!&)(?=[^\W\d_])")
PROTECTED = re.compile(
    r"https?://[^\s<>\"']+|magnet:\?[^\s<>\"']+|"
    r"</?[A-Za-z][^<>]*>|%(?:L?\d+|L?n|%)|"
    r"qBittorrent Remote|qBittorrent|BitTorrent|libtorrent|WebUI|SHA-256|"
    r"\*\.torrent|\.torrent|\bIPv[46]\b|\bHTTPS?\b|\bDHT\b|\bRSS\b|\bI2P\b"
)
PLURALS = {
    "de": (["%n Torrent abgeschlossen — %1", "%n Torrents abgeschlossen — %1"], ["\n…und %n weiterer", "\n…und %n weitere"], ["%n Torrent hinzugefügt — %1", "%n Torrents hinzugefügt — %1"]),
    "fr": (["%n torrent terminé — %1", "%n torrents terminés — %1"], ["\n…et %n autre", "\n…et %n autres"], ["%n torrent ajouté — %1", "%n torrents ajoutés — %1"]),
    "es": (["%n torrent completado — %1", "%n torrents completados — %1"], ["\n…y %n más", "\n…y %n más"], ["%n torrent añadido — %1", "%n torrents añadidos — %1"]),
    "pt_BR": (["%n torrent concluído — %1", "%n torrents concluídos — %1"], ["\n…e mais %n", "\n…e mais %n"], ["%n torrent adicionado — %1", "%n torrents adicionados — %1"]),
    "it": (["%n torrent completato — %1", "%n torrent completati — %1"], ["\n…e %n altro", "\n…e %n altri"], ["%n torrent aggiunto — %1", "%n torrent aggiunti — %1"]),
    "ru": (["Завершён %n торрент — %1", "Завершено %n торрента — %1", "Завершено %n торрентов — %1"], ["\n…и ещё %n", "\n…и ещё %n", "\n…и ещё %n"], ["Добавлен %n торрент — %1", "Добавлено %n торрента — %1", "Добавлено %n торрентов — %1"]),
    "pl": (["Ukończono %n torrent — %1", "Ukończono %n torrenty — %1", "Ukończono %n torrentów — %1"], ["\n…i jeszcze %n", "\n…i jeszcze %n", "\n…i jeszcze %n"], ["Dodano %n torrent — %1", "Dodano %n torrenty — %1", "Dodano %n torrentów — %1"]),
    "zh_CN": (["%n 个 torrent 已完成 — %1"], ["\n…以及其他 %n 个"], ["已添加 %n 个 torrent — %1"]),
    "zh_TW": (["%n 個 torrent 已完成 — %1"], ["\n…以及其他 %n 個"], ["已新增 %n 個 torrent — %1"]),
    "ja": (["%n 件のトレントが完了 — %1"], ["\n…ほか %n 件"], ["%n 件のトレントを追加 — %1"]),
    "ko": (["토렌트 %n개 완료 — %1"], ["\n…외 %n개"], ["토렌트 %n개 추가됨 — %1"]),
    "tr": (["%n torrent tamamlandı — %1"], ["\n…ve %n tane daha"], ["%n torrent eklendi — %1"]),
}
PLURAL_KEYS = ("%n torrent(s) completed — %1", "\n…and %n more", "%n torrent(s) added — %1")


def read_ts(path):
    return ET.parse(path).getroot()


def active_entries(root):
    for context in root.findall("context"):
        name = context.findtext("name")
        for message in context.findall("message"):
            t = message.find("translation")
            if t is not None and t.get("type") in {"vanished", "obsolete"}:
                continue
            s = message.findtext("source", "")
            if not s:
                continue
            yield (name, s, message.findtext("comment", ""), message.get("numerus") == "yes"), message


def clean(root):
    for context in root.findall("context"):
        for m in context.findall("message"):
            t = m.find("translation")
            if not m.findtext("source", "") or (t is not None and t.get("type") in {"vanished", "obsolete"}):
                context.remove(m)
        if not context.findall("message"):
            root.remove(context)
    return root


def write_ts(root, path, lang):
    ET.indent(root, space="    ")
    prefix = '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE TS>\n'
    if lang != "en":
        prefix += ("<!-- Experimental; upstream qBittorrent translations (GPL-3.0-or-later), "
                   "commit " + UPSTREAM + ", src/lang/qbittorrent_" + lang + ".ts. "
                   "Remote-specific additions are AI-assisted; completion batch uses Meta M2M-100 "
                   "(MIT), model " + MODEL + "@" + REVISION + ". Not human-reviewed. -->\n")
    path.write_text(prefix + ET.tostring(root, encoding="unicode", short_empty_elements=False) + "\n", encoding="utf-8")


def boundary(source, text):
    if not source.strip():
        return source
    start = source[:len(source) - len(source.lstrip())]
    end = source[len(source.rstrip()):]
    return start + text.strip() + end


def valid(source, target):
    return (isinstance(target, str) and bool(target.strip())
            and not any(ord(c) < 32 and c not in "\t\n\r" for c in target)
            and collections.Counter(PLACEHOLDER.findall(source)) == collections.Counter(PLACEHOLDER.findall(target))
            and TAG.findall(source) == TAG.findall(target)
            and source.count("\n") == target.count("\n")
            and len(MNEMONIC.findall(source)) == len(MNEMONIC.findall(target))
            and "<unk>" not in target
            and not re.search(r"ZXQ\d+QXZ", target, re.I))


def normalized(source, text, lang):
    if not text or not text.strip():
        return None
    text = boundary(source, text)
    if len(MNEMONIC.findall(source)) != len(MNEMONIC.findall(text)):
        if len(MNEMONIC.findall(source)) > 1:
            return None
        text = MNEMONIC.sub("", text)
        if MNEMONIC.search(source):
            text = add_mnemonic(source, text, lang)
    return text if valid(source, text) else None


def add_mnemonic(source, text, lang):
    match = MNEMONIC.search(source)
    if not match:
        return text
    original = source[match.end()]
    if lang in {"zh_CN", "zh_TW", "ja", "ko"}:
        stripped = text.rstrip()
        return stripped + " (&" + original.upper() + ")" + text[len(stripped):]
    index = next((i for i, c in enumerate(text) if c.casefold() == original.casefold() and c.isalpha()), None)
    if index is None:
        index = next((i for i, c in enumerate(text) if c.isalpha()), None)
    if index is None:
        return text + " (&" + original.upper() + ")"
    return text[:index] + "&" + text[index:]


def existing_dictionary(root):
    exact = {}
    by_source = collections.defaultdict(set)
    for context in root.findall("context"):
        name = context.findtext("name")
        for message in context.findall("message"):
            t = message.find("translation")
            if t is None or t.get("type") == "unfinished" or len(t):
                continue
            s = message.findtext("source", "")
            value = t.text
            if not s or not value or not value.strip():
                continue
            key = (name, s, message.findtext("comment", ""), False)
            exact[key] = value
            if not key[2]:
                by_source[s].add(value)
    return exact, by_source


def invariant(s):
    # No prose: symbols, placeholders, units, product names and protocol identifiers.
    stripped = PROTECTED.sub("", s)
    stripped = re.sub(r"\b(?:[KMGTPE]?i?B(?:/s)?|[KMGTPE]?bps|TCP|UDP|IP|SSL|TLS|"
                      r"SOCKS[45]?|UTF-8|UTF-16|Qt|JSON|URL|URI|API|UPnP|NAT-PMP|PEX|LSD|"
                      r"KiB|MiB|GiB|TiB|ms|μs|B/s|N/A)\b", "", stripped)
    return not re.search(r"[A-Za-z]{2,}", stripped)


def get_model():
    from huggingface_hub import snapshot_download
    import ctranslate2
    from transformers import AutoTokenizer
    import subprocess
    model_path = Path(os.environ.get("RUNNER_TEMP", "/tmp")) / "qbt-m2m100-int8"
    source = snapshot_download(repo_id=MODEL, revision=REVISION,
                               allow_patterns=["*.json", "*.model", "pytorch_model.bin"])
    if not (model_path / "model.bin").exists():
        subprocess.run(["ct2-transformers-converter", "--model", source,
                        "--output_dir", str(model_path), "--quantization", "int8"], check=True)
    tokenizer = AutoTokenizer.from_pretrained(source, src_lang="en", trust_remote_code=False)
    translator = ctranslate2.Translator(str(model_path), device="cpu", compute_type="int8",
                                       inter_threads=1, intra_threads=min(4, os.cpu_count() or 2))
    return tokenizer, translator


class Engine:
    def __init__(self, lang, backend):
        self.lang = lang
        self.tokenizer, self.model = backend
        self.code = {"pt_BR": "pt", "zh_CN": "zh", "zh_TW": "zh"}.get(lang, lang)
        self.cache = {}
        self.converter = None
        if lang == "zh_TW":
            from opencc import OpenCC
            self.converter = OpenCC("s2twp")

    def localize(self, text):
        if self.converter:
            text = self.converter.convert(text)
        if self.lang == "pt_BR":
            for a, b in (("ficheiros", "arquivos"), ("ficheiro", "arquivo"),
                         ("descarregar", "baixar"), ("ecrã", "tela"),
                         ("utilizador", "usuário"), ("utilizadores", "usuários"),
                         ("palavra-passe", "senha")):
                text = re.sub(r"\b" + re.escape(a) + r"\b", b, text, flags=re.I)
        return text

    def predict(self, strings):
        # Explicit reviewed-for-meaning AI seed for the ambiguous Korean queue phrase.
        if self.lang == "ko":
            self.cache.setdefault("Add to top of queue", "대기열 맨 위에 추가")
        work = sorted(set(strings) - self.cache.keys(), key=len)
        prefix = self.tokenizer.lang_code_to_token[self.code]
        for offset in range(0, len(work), 16):
            batch = work[offset:offset+16]
            tokens = [self.tokenizer.convert_ids_to_tokens(self.tokenizer.encode(s)) for s in batch]
            results = self.model.translate_batch(tokens, target_prefix=[[prefix]] * len(tokens),
                                                 beam_size=4, max_decoding_length=512)
            for s, result in zip(batch, results):
                hyp = result.hypotheses[0]
                if hyp and hyp[0] == prefix:
                    hyp = hyp[1:]
                out = self.tokenizer.decode(self.tokenizer.convert_tokens_to_ids(hyp), skip_special_tokens=True)
                out = self.localize(out.strip())
                if not out or "<unk>" in hyp:
                    # Retry a failed segment on its own with a wider beam and
                    # an explicit minimum length. Never silently mark it finished.
                    retry = self.model.translate_batch(
                        [self.tokenizer.convert_ids_to_tokens(self.tokenizer.encode(s))],
                        target_prefix=[[prefix]], beam_size=8, min_decoding_length=2,
                        max_decoding_length=512, suppress_sequences=[["<unk>"]])[0]
                    hyp = retry.hypotheses[0]
                    if hyp and hyp[0] == prefix:
                        hyp = hyp[1:]
                    out = self.localize(self.tokenizer.decode(
                        self.tokenizer.convert_tokens_to_ids(hyp), skip_special_tokens=True).strip())
                    if not out or "<unk>" in hyp:
                        raise RuntimeError(f"{self.lang}: empty or unknown model output for {s!r}")
                self.cache[s] = out
            if offset % 160 == 0:
                print(f"{self.lang}: {offset + len(batch)}/{len(work)} neural segments", flush=True)

    def translate_many(self, sources):
        # Preserve line boundaries and mnemonic syntax. Try a whole sentence with
        # protected placeholders first; fall back to translating text fragments.
        prepared = {}
        work = set()
        for source in set(sources):
            source_plain = MNEMONIC.sub("", source)
            segments = []
            for line in source_plain.split("\n"):
                if invariant(line):
                    segments.append((line, None, []))
                    continue
                values = []
                def mask(match):
                    values.append(match.group())
                    return f"ZXQ{len(values)-1}QXZ"
                masked = PROTECTED.sub(mask, line).strip()
                if not masked:
                    segments.append((line, None, []))
                    continue
                work.add(masked)
                segments.append((line, masked, values))
            prepared[source] = segments
        self.predict(work)
        fallback = set()
        results = {}
        for source, segments in prepared.items():
            output = []
            for line, masked, values in segments:
                if masked is None:
                    output.append((line, False))
                    continue
                text = self.cache[masked]
                for i, value in enumerate(values):
                    token = f"ZXQ{i}QXZ"
                    text = text.replace(token, value)
                if (collections.Counter(PLACEHOLDER.findall(line)) != collections.Counter(PLACEHOLDER.findall(text))
                    or TAG.findall(line) != TAG.findall(text)
                    or any(text.count(v) != line.count(v) for v in set(values))
                    or re.search(r"ZXQ\d+QXZ", text, re.I)):
                    chunks = []
                    last = 0
                    for m in PROTECTED.finditer(line):
                        chunks.extend([(line[last:m.start()], False), (m.group(), True)])
                        last = m.end()
                    chunks.append((line[last:], False))
                    for chunk, protected in chunks:
                        if not protected and not invariant(chunk) and chunk.strip():
                            fallback.add(chunk.strip())
                    output.append((chunks, True))
                else:
                    output.append((boundary(line, text), False))
            results[source] = output
        self.predict(fallback)
        completed = {}
        for source, output in results.items():
            lines = []
            for line, is_chunks in output:
                if not is_chunks:
                    lines.append(line)
                else:
                    parts = []
                    for chunk, protected in line:
                        if protected or invariant(chunk) or not chunk.strip():
                            parts.append(chunk)
                        else:
                            parts.append(boundary(chunk, self.cache[chunk.strip()]))
                    lines.append("".join(parts))
            text = "\n".join(lines)
            text = MNEMONIC.sub("", text)
            text = add_mnemonic(source, text, self.lang)
            if not valid(source, text):
                raise RuntimeError(f"{self.lang}: structural validation failed: {source!r} -> {text!r}")
            completed[source] = text
        return completed


def complete_one(input_dir, output_dir, lang, backend):
    input_file = input_dir / (PREFIX + lang + ".ts")
    root = read_ts(input_file)
    exact, same = existing_dictionary(root)
    url = "https://raw.githubusercontent.com/qbittorrent/qBittorrent/" + UPSTREAM + "/src/lang/qbittorrent_" + lang + ".ts"
    with urllib.request.urlopen(url, timeout=90) as response:
        upstream = ET.fromstring(response.read())
    up_exact, up_same = existing_dictionary(upstream)
    clean(root)
    pending = []
    stats = collections.Counter()
    unchanged = []
    def set_value(m, text):
        t = m.find("translation")
        if t is None:
            t = ET.SubElement(m, "translation")
        t.clear()
        t.text = text
    for key, message in active_entries(root):
        context, source, comment, plural = key
        if plural:
            values = PLURALS[lang][PLURAL_KEYS.index(source)]
            t = message.find("translation")
            count = len(t.findall("numerusform"))
            if count != len(values):
                raise RuntimeError(f"{lang}: Qt expects {count} plural forms, got {len(values)}")
            t.clear()
            for value in values:
                if not valid(source, value):
                    raise RuntimeError("invalid plural")
                ET.SubElement(t, "numerusform").text = value
            stats["plural"] += 1
            continue
        value = None
        current = message.find("translation")
        if current is not None and current.get("type") != "unfinished" and not len(current):
            value = normalized(source, current.text, lang)
            if value is not None:
                stats["retained"] += 1
        if value is None:
            for candidate in (exact.get(key), up_exact.get(key)):
                value = normalized(source, candidate, lang)
                if value is not None:
                    stats["exact_reuse"] += 1
                    break
        if value is None and not comment:
            candidates = same[source] | up_same[source]
            normalized_values = {x for c in candidates if (x := normalized(source, c, lang)) is not None}
            if len(normalized_values) == 1:
                value = normalized_values.pop()
                stats["unambiguous_reuse"] += 1
        if value is None and invariant(source) and not MNEMONIC.search(source):
            value = source
            stats["invariant"] += 1
        if value is not None:
            set_value(message, value)
        else:
            pending.append((key, message))
    print(f"{lang}: {len(pending)} messages for neural translation; {dict(stats)}", flush=True)
    engine = Engine(lang, backend)
    translations = engine.translate_many([key[1] for key, _ in pending])
    for key, message in pending:
        value = translations[key[1]]
        if value == key[1]:
            unchanged.append({"context": key[0], "source": key[1]})
        set_value(message, value)
        stats["neural"] += 1
    write_ts(root, output_dir / (PREFIX + lang + ".ts"), lang)
    (output_dir / (lang + ".json")).write_text(json.dumps(
        {"locale": lang, "counts": dict(stats), "same_as_source_neural_review": unchanged},
        indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"{lang}: {dict(stats)}; {len(unchanged)} neural outputs identical to source (flagged for review)", flush=True)


def verify(input_dir, output_dir):
    en = clean(read_ts(input_dir / (PREFIX + "en.ts")))
    expected = set(key for key, _ in active_entries(en))
    if len(expected) != 2269:
        raise RuntimeError(f"Unexpected extracted nonempty key count: {len(expected)}")
    write_ts(en, output_dir / (PREFIX + "en.ts"), "en")
    for lang in LOCALES:
        path = output_dir / (PREFIX + lang + ".ts")
        root = read_ts(path)
        entries = list(active_entries(root))
        if len(entries) != len(expected) or set(key for key, _ in entries) != expected:
            raise RuntimeError(f"{lang}: missing or duplicate context/source keys")
        for key, m in entries:
            t = m.find("translation")
            if t is None or t.get("type") in {"unfinished", "obsolete", "vanished"}:
                raise RuntimeError(f"{lang}: unfinished {key!r}")
            values = [n.text for n in t.findall("numerusform")] if key[3] else [t.text]
            if not values or not all(valid(key[1], value) for value in values):
                raise RuntimeError(f"{lang}: invalid {key!r}")
            if key[3] and len(values) != len(PLURALS[lang][PLURAL_KEYS.index(key[1])]):
                raise RuntimeError(f"{lang}: invalid plural count")
        report = json.loads((output_dir / (lang + ".json")).read_text())
        if sum(report["counts"].values()) != len(expected):
            raise RuntimeError(f"{lang}: report totals mismatch")
        print(f"{lang}: {len(entries)}/{len(expected)} structurally populated and verified", flush=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--input", type=Path, required=True)
    p.add_argument("--output", type=Path, required=True)
    p.add_argument("--locales", nargs="+")
    p.add_argument("--verify", action="store_true")
    args = p.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    if args.verify:
        verify(args.input, args.output)
        return
    backend = get_model()
    for lang in args.locales:
        if lang not in LOCALES:
            raise RuntimeError("unknown locale")
        complete_one(args.input, args.output, lang, backend)


if __name__ == "__main__":
    main()
