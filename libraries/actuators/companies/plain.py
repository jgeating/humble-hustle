"""Takes the researchers' working log out of what readers see. Which page refused a program, which error number came back and which file held the
exchange rates help the next researcher and nobody else: they stay in the research file, and the page says in plain words what was not found.

    clean(d)   changes one research file that is about to be published. Returns what was left out, for the tests.
"""
import re

LOG = re.compile(r"captcha|\bHTTP[ /]*[345]\d\d|\b(?:returned|error|status|gave|hit|to) (?:a )?(?:403|404|429|503)\b|\b(?:403|404|429|503)[ /-]?(?:forbidden|block\w*|refus\w*|errors?|rate)|/(?:403|429|503)/|"
                 r"robots\.txt|whole[- ]domains?\b|(?:domain|recorded|repository) refusal|refused-domain|er-api|web ?fetch|web ?search tool|our (?:reader|fetcher|crawler)|anti-?bot|bot[- ](?:check|wall|protection|block\w*)|cloudflare|\bWAF\b|user-agent|"
                 r"\bscrap(?:er|ing|ed)\b (?:from|blocked|returned|the)|automated (?:reader|access|fetch|scrap\w+)|JS-(?:blocked|rendered|only)|JS anti|javascript challenge|verification page|slider (?:captcha|check)|snippets?\b|search[- ]engine|search index|wayback|"
                 r"\b(?:site|page|portal|server|host|domain|shop|store|storefront)s?\b(?: \w+){0,2} refused\b|\brefused (?:an |our |all )?(?:automated|reader|access|third-party site|fetch|connection)|\b(?:curl|urllib|playwright|worktree|subagent)\b|"
                 r"\b(?:clone_candidates|claude|chatgpt|gemini)[\w/]*\.json|\bdrops/|(?<![\w/.-])[a-z][a-z_-]+\.json\b|(?:claude|chatgpt|gemini)(?:'s)?[/ ](?:china|elsewhere)|logged in searched|see searched|earlier library record|(?:refused|not open to) (?:the|a|our) (?:check|second reader|second check|direct read\w*)|\bbanned\b|\bhit (?:a |the )?(?:\d+ )?quota|quota limit|left alone|could not be read|\bnull\b|isAuthed|\bfetch(?:es|ed)?\b|\bautomated reads?\b|(?:source|domain|IP) blocks?\b|\bblocked (?:\w+ )?(?:storefronts?|resellers?|shops?|sites?|stores?|registr\w+|director\w+)|Shopify endpoints|"
                 r"cross-(?:model|drop)|company drops|dedicated entry|cleanly scoped|in this pass|api\.frankfurter|\bBRIEF\.md|press article first cited|inspected via|rendered page|"
                 r"(?:actuators?|motors?)(?: motor)? librar(?:y|ies)\b|\b(?:in|from) (?:this |the |our )?library\b|\bthe library(?:'s| recorded)|\bLibrary (?:lacks|already)|existing library|libraries/actuators|library (?:capture|reading)|refused (?:it|direct read\w*|20\d\d)|site refused\b", re.I)
OURS = re.compile(r"cross-?(?:link|model|ref)|\bwave ?2|assignments?\.json|assignments? (?:links|cross)|\blibrary\b|structured fields|\brepo(?:sitory)?\b|shared_platform|peer (?:competitors|suppliers)|second (?:reader|check)|\bfields? set to null|answer 'not found'|blocked automated|excluding refused|catalog(?:ue)? assignment|joint catalog|inherited|first researcher|earlier (?:[\w-]+ )?(?:versions?|estimate|guess|figure|draft)|was taken out|archive download|indexed (?:text|filing text)|excerpts only|seen in search results|search results|as text extracted|this (?:file|record)\b|not checked again|(?:^|[.] )checked against|(?:^|[.] )excluded from|site was excluded|assignments? overlap|tracked separately|no independent (?:production|sales)[^.]* added|twd_yahoo|redone here|were? removed (?:because|as)|were removed\b|(?:was|were) (?:excluded|left out) (?:here|from this)|an unrelated|preserved transparently|the prompt\b|the old file|were listed as|we preserve|read by machine|kept in (?:business|units)\b|listed in revenue\b|FYMar|'year: |excluded from (?:component suppliers|units)|PDF retrieval|first cited could not", re.I)   # the researchers' notes only: how our own files hang together
LEANS = re.compile(r"(?:neither|both|it|they|that|this|these|those|which|so|hence|therefore|thus|excluded|omitted|not cited)\b", re.I)
NAMES = [(re.compile(a, re.I), b) for a, b in (
         (r"filing whose website could not be opened at the check, so it was not read a second time", "filing, read only once"), (r",? which could not be opened in the check", ", and were read only once"), (r"\bThey not read in the check\b", "They were read only once"), (r"(?<=\. )Not (?:read|opened) in the check", "Read only once"), (r"\bnot (?:read|opened) in the check", "read only once"),
         (r"could not be opened (?:in|at) the check(?:, so it was not read a second time)?", "was read only once"), (r"\bthat could not be opened a second time", "read only once"), (r"could not be opened a second time", "was read only once"), (r" opened in the check\b", ""),
         (r"^[^:()]{0,90}\bdownloaded and (?:text-)?extracted(?: \([^)]*\))?: ", ""), (r"\bAlso extracted\b", "Also:"), (r",? (?:indexed )?text excerpts saved|,? indexed excerpts only|, extracted text$| extracted locally|; minimal extractable text, not OCR-rendered", ""),
         (r"\bthis researcher's\b", "our"), (r"^Indexed (?=product reference)", ""), (r" via api\.frankfurter\.app", ""), (r"\bby this researcher\b", "by us"),
         (r"(?:^|(?<=\. ))cross-link(?:ed|s)?: (?!\()", ""), (r"\s*\((?:claude|chatgpt|gemini)/[\w-]+\.json\)", ""), (r"[;,—–]* ?(?:—|–)? ?(?:missing|absent) from actuators\.json", ""), (r"\bactuator_revenue\b", "actuator sales"), (r"\brevenue\[\d\](?:\.usd|\['usd'\])?", "whole-company sales"), (r"\bshare_low\b", "the low share"), (r"\bshare_high\b", "the high share"),
         (r"\blow_usd\b", "the low end"), (r"\bhigh_usd\b", "the high end"), (r"\b(factories|customers|suppliers|units|products|revenue|business)\[\]", r"\1"), (r"\bsets the (low|high) end\b", r"sets the \1 end"))]
SKIP = {"url", "site", "name", "address", "refs", "file", "by", "certainty", "basis", "kind", "scope", "status"}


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
    s = re.sub(r"\s*\[[^\[\]]*(?:cross-link|claude|chatgpt|gemini|librar(?:y|ies)\b)[^\[\]]*\]", "", s)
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
    if notes and (LOG.search(s) or OURS.search(s)):
        if re.search(r"\(?\b1\)|^1\. ", s):                                # a numbered list loses its thread when one point goes
            return ""
        L, K, gone = _parts(s, ".。"), [], False
        for p in L:
            gone = bool(LOG.search(p) or OURS.search(p)) or gone and bool(LEANS.match(p))
            K += [] if gone else [p]
        return " ".join(K)
    if not LOG.search(s):
        return s
    L, K, gone = _parts(s), [], False
    for p in L:
        gone = bool(LOG.search(p)) or gone and bool(LEANS.match(p))     # and what leans on a piece that went goes with it
        K += [] if gone else [p]
    keep = re.sub(r"[;,:]$", ".", " ".join(K).strip())
    if len(keep) < 16 and len(was) > 40:                             # "store exists." says nothing by itself
        return ""
    return keep[:1].upper() + keep[1:] if K and K[0] is not L[0] else keep


def clean(d):
    out = []

    def walk(o, path):
        if isinstance(o, dict):
            for k, v in list(o.items()):
                if k in SKIP or k.endswith("url"):
                    continue
                if isinstance(v, str):
                    new = plain(v, k == "notes" and not path) or (v if k == "title" else "")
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
    sought = d.pop("searched", None) or []
    walk(d, "")
    for x in d.get("shops") or []:
        for k in ("site", "name"):
            if isinstance(x.get(k), str):
                x[k] = _brackets(x[k]) or x[k]
    d["searched"] = [{"looked_for": s["looked_for"], "result": "not found"} for s in sought                # a page that did not open tells a reader nothing
                     if re.match(r"\s*(?:not found|not disclosed|none)\b", str(s.get("result")), re.I) and s.get("looked_for") and not LOG.search(s["looked_for"]) and not re.search(r"refused|blocked|cross-link|\.json\b|library|endpoint", s["looked_for"], re.I)]
    return out
