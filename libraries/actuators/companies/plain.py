"""Takes the researchers' working log out of what readers see. Which page refused a program, which error number came back and which file held the
exchange rates help the next researcher and nobody else: they stay in the research file, and the page says in plain words what was not found.

    clean(d)   changes one research file that is about to be published. Returns what was left out, for the tests.
"""
import re

LOG = re.compile(r"captcha|\bHTTP[ /]*[345]\d\d|\b(?:returned|error|status|gave|with|a) (?:403|404|429|503)\b(?! ?[a-z]*(?:units|people|staff|mm|kg|N|W))|\b(?:403|404|429|503)[ /-]?(?:forbidden|block\w*|refus\w*|errors?|rate)|/(?:403|429|503)/|"
                 r"robots\.txt|whole[- ]domains?\b|(?:domain|recorded|repository) refusal|refused-domain|er-api|web ?fetch|web ?search tool|our (?:reader|fetcher|crawler)|anti-?bot|bot[- ](?:check|wall|protection|block\w*)|cloudflare|\bWAF\b|user-agent|"
                 r"\bscrap(?:er|ing|ed)\b (?:from|blocked|returned|the)|automated (?:reader|access|fetch|scrap\w+)|JS-(?:blocked|rendered|only)|JS anti|javascript challenge|verification page|slider (?:captcha|check)|snippets?\b|search[- ]engine|search index|wayback|"
                 r"\b(?:site|page|portal|server|host|domain|shop|store|storefront)s?\b(?: \w+){0,2} refused\b|\brefused (?:an |our |all )?(?:automated|reader|access|third-party site|fetch|connection)|\b(?:curl|urllib|playwright|worktree|subagent)\b|"
                 r"\b(?:clone_candidates|claude|chatgpt|gemini)[\w/]*\.json|\bdrops/|(?<![\w/.-])[a-z][a-z_-]+\.json\b|(?:claude|chatgpt|gemini)(?:'s)?[/ ](?:china|elsewhere)|logged in searched|see searched|earlier library record|(?:refused|not open to) (?:the|a|our) (?:check|second reader|second check|direct read\w*)|refused (?:it|direct read\w*|20\d\d)|site refused\b", re.I)
OURS = re.compile(r"cross-?(?:link|model|ref)|\bwave ?2|assignments\b|\blibrary\b|structured fields|\brepo(?:sitory)?\b|shared_platform|peer (?:competitors|suppliers)|second (?:reader|check)|\bfields? set to null|answer 'not found'|blocked automated|excluding refused", re.I)   # the researchers' notes only: how our own files hang together
NAMES = [(re.compile(a, re.I), b) for a, b in ((r"\bcross-link(?:ed|s)?: ", ""), (r"\s*\((?:claude|chatgpt|gemini)/[\w-]+\.json\)", ""), (r"[;,—–]* ?(?:—|–)? ?(?:missing|absent) from actuators\.json", ""), (r"\bactuator_revenue\b", "actuator sales"), (r"\brevenue\[\d\](?:\.usd|\['usd'\])?", "whole-company sales"), (r"\bshare_low\b", "the low share"), (r"\bshare_high\b", "the high share"),
         (r"\blow_usd\b", "the low end"), (r"\bhigh_usd\b", "the high end"), (r"\b(factories|customers|suppliers|units|products)\[\]", r"\1"), (r"\bsets the (low|high) end\b", r"sets the \1 end"))]
SKIP = {"url", "site", "name", "title", "address", "refs", "file", "by", "certainty", "basis", "kind", "scope", "status"}


def _parts(s, ends=".;。；"):
    """Sentences, and the pieces between semicolons. Nothing ends inside brackets, in a number, a web address or a short form."""
    out, deep, at = [], 0, 0
    for i, c in enumerate(s):
        deep = max(0, deep + (c in "([（") - (c in ")]）"))
        if c in ends and not deep and (c in "。；" or s[i + 1:i + 2] in (" ", "\n")) and not (c == "." and re.search(r"\b(?:Inc|Ltd|Co|No|approx|est|e\.g|i\.e|vs|pp?|Dr|St|Corp|[A-Z])$", s[max(0, i - 8):i])):
            out.append(s[at:i + 1].strip())
            at = i + 1
    return [p for p in [*out, s[at:].strip()] if p]


def _brackets(s):
    """Without the bracketed asides that only talk about reading pages or name our own files."""
    s = re.sub(r"\s*\[[^\[\]]*(?:cross-link|claude|chatgpt|gemini)[^\[\]]*\]", "", s)
    return re.sub(r"\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)", lambda m: "" if LOG.search(m[1]) or re.fullmatch(r"(?:claude|chatgpt|gemini)(?:/\w+)?", m[1]) else m[0], s)


def plain(s, notes=False):
    """The text without the pieces that only talk about how pages were read, or "" when nothing else is left."""
    was = s
    if "fx_rates" in s:
        s = re.sub(r"\s*\(\s*\)", "", re.sub(r"(?:,? ?\b(?:from|in|per|using|via)\b)? ?`?[\w/.-]*fx_rates\w*\.json`?", "", s))
        s = re.sub(r"\b([Cc]onverted) ECB", r"\1 at ECB", s)
    for a, b in NAMES:
        s = a.sub(b, s)
    s = _brackets(s)
    bad = lambda p: LOG.search(p) or notes and OURS.search(p)   # noqa: E731
    if not bad(s):
        return s if s != was else was
    L = _parts(s, ".。") if notes else _parts(s)      # in the notes a clause leans on the one before it, so whole sentences go
    K = [p for p in L if not bad(p)]
    keep = re.sub(r"[;,:]$", ".", " ".join(K).strip())
    return keep[:1].upper() + keep[1:] if K and K[0] is not L[0] else keep


SHUT = re.compile(r"\brefus|\bblocked|captcha|\bHTTP\b|log-?in|sign-?in|logged-in|unreadable|200 OK|\b40[0-9]\b|\b429\b|\btimed? ?out|time-?out|per protocol|from citations|could not inspect|auth-gated|portal failed|not readable", re.I)
HOW = re.compile(r"time-?out|timed out|connection|redirect|loop\b|DNS|no route|skipped per|policy|search_web|\bJS\b|Access Denied|\.json\b|HTTP|verification|\bapi\.|login", re.I)


def outcome(s):
    """What came of a search, for a reader."""
    if not SHUT.search(s) and not LOG.search(s):
        return s
    if re.search(r"not found", s, re.I):
        return "Not found, and some pages could not be read"
    return "Needs an account, so it was not read" if re.search(r"log-?in|logged-in|sign-?in|auth-gated", s, re.I) and not re.search(r"refus|captcha|block", s, re.I) else "The page could not be read"


def clean(d):
    out = []

    def walk(o, path):
        if isinstance(o, dict):
            for k, v in list(o.items()):
                if k in SKIP or k.endswith("url"):
                    continue
                if isinstance(v, str):
                    new = outcome(v) if path == "searched" and k == "result" else ("" if HOW.search(v) else plain(v)) if path == "searched" and k == "where" else plain(v, k == "notes" and not path)
                    if new != v:
                        out.append((f"{path}.{k}", v, new))
                        o[k] = new
                else:
                    walk(v, k)
        elif isinstance(o, list):
            for i, v in enumerate(o):
                if isinstance(v, str):
                    new = plain(v)
                    if new != v:
                        out.append((path, v, new))
                        o[i] = new
                else:
                    walk(v, path)
            o[:] = [v for v in o if v != ""]
    walk(d, "")
    for s in d.get("searched") or []:
        if not s.get("looked_for") or re.search(r"refused|blocked|cross-link|\.json\b", s["looked_for"], re.I):
            s["_gone"] = 1
    if d.get("searched"):
        d["searched"] = [s for s in d["searched"] if not s.get("_gone")]
    return out
