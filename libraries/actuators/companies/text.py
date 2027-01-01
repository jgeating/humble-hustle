"""Two small readers every part of the build shares: a text without accents and capitals, and a link that really is one."""
import re
import unicodedata


def plain(s):
    return "".join(c for c in unicodedata.normalize("NFD", str(s or "").lower()) if not unicodedata.combining(c)).strip()


def web(u):
    return u if isinstance(u, str) and re.match(r"https?://", u) else ""
