"""One-off: replaces a stray NUL byte (a broken CSS escape) in a concept file with the escape.
Usage: python docs/concepts-v2/tools/fix-nul.py <file>
"""
import sys

path = sys.argv[1]
data = open(path, "rb").read()
before = data.count(b"\x00")
data = data.replace(b"\x00b7", b"\\00b7").replace(b"\x00", b"")
open(path, "wb").write(data)
print("nul bytes:", before, "->", data.count(b"\x00"))
