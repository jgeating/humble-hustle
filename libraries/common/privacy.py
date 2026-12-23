"""No personal data in this public repository (AGENTS.md): a build stops on an email address that names a person,
or a role followed by a person's name ("owner Jane Smith").

    personal_emails(obj) -> sorted addresses in any string inside obj whose name part is not a general mailbox
    check(obj, what)     raises SystemExit listing them

General mailboxes (sales@, info@, quotes@, globalsales@ ...) are a company's public contact and may stay.
"""
import json
import re

EMAIL = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
RETINA = re.compile(r"@[1-4]x[\w.-]*\.(?:png|jpe?g|webp|avif|svg|gif)$", re.I)   # a picture file name (logo@2x.png), not an address
GENERAL = re.compile(r"^(?:global|us|na|eu|uk|intl)?[._-]?(?:sales|info|quotes?|rfq|support|contact|service|services|office|"
                     r"admin|orders?|engineering|hello|inquir(?:y|ies)|enquir(?:y|ies)|customerservice|cs|mail|estimating|"
                     r"purchasing|no-?reply|webmaster|marketing|help|team|general|reception|press|media|careers|jobs|hr|"
                     r"accounts?|accounting|billing|export|tech|technical|quality|shop|public|ly\.public)$", re.I)


def personal_emails(obj):
    s = obj if isinstance(obj, str) else json.dumps(obj, ensure_ascii=False)
    return sorted({e for e in EMAIL.findall(s) if not GENERAL.match(e.split("@")[0]) and not RETINA.search(e)})


NAME = r"[A-ZÀ-ÞŁŚŻŹĆŃ][^\W\d_]+(?: [A-Z]\.)? [A-ZÀ-ÞŁŚŻŹĆŃ][^\W\d_]+"
PERSON = re.compile(r"\b(?i:president|owner|(?:co-?)?founder|ceo|cto|coo|cfo|chairman|director|contact|manager)s?\b"
                    r"(?i:[\s:,–—-]*(?:(?:were|are|is|was|include|includes)\s+)?)" + NAME
                    + r"|" + NAME + r"(?i:,? as (?:the |its )?(?:president|owner|(?:co-?)?founder|ceo|cto|coo|cfo|chairman))")


def named_people(obj):
    s = obj if isinstance(obj, str) else json.dumps(obj, ensure_ascii=False)
    return sorted({m[0] for m in PERSON.finditer(s)})


def check(obj, what):
    bad = personal_emails(obj) + named_people(obj)
    if bad:
        raise SystemExit(f"{what}: email addresses or named people (public repo, AGENTS.md): {', '.join(bad)}")
