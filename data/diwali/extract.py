# @prose
# # Extracting Diwali's dates
#
# Turns the `holidays` library's table of Diwali's day in India into a plain CSV under `sources/`,
# with no cleaning, as [Python only to extract](../../docs/design.md#python-extract) says. The table
# is a Python dict, so Python's own parser reads it.
#
# It fetches the pinned sdist from PyPI, refuses bytes whose sha256 differs, and reads
# `DIWALI_INDIA_DATES` from `holidays/calendars/hindu.py`. Run it with
# `uv run --no-project data/diwali/extract.py`, only when the pin moves to a new release.
import ast
import csv
import hashlib
import io
import tarfile
import urllib.request
from pathlib import Path

URL = "https://files.pythonhosted.org/packages/cf/78/36a8a5913b8db1c61e6de5e804f224aef9913646749bc03dbcc8aba1898c/holidays-0.111.tar.gz"
SHA256 = "6e1708204b0abe0c919e6c71472f36abbcbb7aa2afbe895c31ecb041c2278b18"
MEMBER = "holidays-0.111/holidays/calendars/hindu.py"
TABLE = "DIWALI_INDIA_DATES"
OUT = Path(__file__).parent / "sources" / "diwali-india-dates.csv"


def fetched() -> bytes:
    """The sdist's bytes, failing when their sum isn't the pinned one."""
    data = urllib.request.urlopen(URL).read()
    digest = hashlib.sha256(data).hexdigest()
    if digest != SHA256:
        raise SystemExit(f"{URL} has the sha256 {digest}, and its pin is {SHA256}")
    return data


def table(source: str) -> list[tuple[int, str, int]]:
    """Each year's month name and day, from the one assignment to the table in the module."""
    found = [
        node.value
        for node in ast.walk(ast.parse(source))
        if isinstance(node, ast.Assign)
        and [getattr(target, "id", None) for target in node.targets] == [TABLE]
    ]
    if len(found) != 1 or not isinstance(found[0], ast.Dict):
        raise SystemExit(f"{MEMBER} assigns {TABLE} {len(found)} times, not once as a dict")
    rows = []
    for key, value in zip(found[0].keys, found[0].values):
        if not (
            isinstance(key, ast.Constant)
            and isinstance(value, ast.Tuple)
            and len(value.elts) == 2
            and isinstance(value.elts[0], ast.Name)
            and isinstance(value.elts[1], ast.Constant)
        ):
            raise SystemExit(f"{TABLE} holds an entry that isn't year: (MONTH, day)")
        rows.append((key.value, value.elts[0].id, value.elts[1].value))
    return rows


def main() -> None:
    with tarfile.open(fileobj=io.BytesIO(fetched())) as archive:
        member = archive.extractfile(MEMBER)
        if member is None:
            raise SystemExit(f"the sdist holds no {MEMBER}")
        source = member.read().decode("utf-8")
    with OUT.open("w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(["year", "month", "day"])
        writer.writerows(table(source))


if __name__ == "__main__":
    main()
