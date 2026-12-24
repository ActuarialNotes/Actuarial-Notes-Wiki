"""What syllabus_watch.py reads as a syllabus, and what it says of one."""
import hashlib
import unittest
from unittest import mock

import syllabus_watch as sw

PAGE = "https://www.soa.org/education/exam-req/edu-exam-x/"
ROW = {"wiki_id": "x-1", "body": "SOA", "page": "Exam X (SOA).md"}
A, B = "https://www.soa.org/a-syllabus.pdf", "https://www.soa.org/b-syllabus.pdf"


class WatchTest(unittest.TestCase):
    def run_check(self, html, files, known, link=A):
        def get(url, tries=3):
            if url == PAGE:
                return html.encode()
            if url in files:
                return files[url]
            raise RuntimeError(url)
        shas = {hashlib.sha256(k).hexdigest() for k in known}
        with mock.patch.object(sw, "get", get), mock.patch.object(sw, "exam_page", lambda r: PAGE), \
                mock.patch.object(sw, "recorded", lambda r: shas):
            return sw.check(ROW, link, None)["verdict"]

    def test_links_in(self):
        docs = sw.links_in('<a href="/x.pdf">March <b>Syllabus</b></a><a href="/fees.pdf">Fees</a>'
                           '<a href="/files/Exam_5_CO_2027.pdf">Download</a>', PAGE)
        self.assertEqual(docs, {"https://www.soa.org/x.pdf": "March Syllabus",
                                "https://www.soa.org/files/Exam_5_CO_2027.pdf": "Download"})

    def test_verdicts(self):
        a, b = f'<a href="{A}">Syllabus</a>', f'<a href="{B}">Syllabus</a>'
        self.assertEqual(self.run_check(a, {A: b"1"}, [b"1"]), "current")
        self.assertEqual(self.run_check(a, {A: b"2"}, [b"1"]), "reposted")
        self.assertEqual(self.run_check(b, {A: b"1", B: b"2"}, [b"1"]), "newer")
        self.assertEqual(self.run_check(b, {A: b"1", B: b"2"}, [b"1", b"2"]), "not-linked")
        self.assertEqual(self.run_check("", {A: b"1"}, [b"1"]), "current")
        self.assertEqual(self.run_check(a, {}, [b"1"]), "unreachable")

    def test_every_page_is_known(self):
        import json
        rows = json.loads((sw.ROOT / "scripts/exam_catalog.json").read_text(encoding="utf-8"))["exams"]
        blank = [r["wiki_id"] for r in rows if not sw.exam_page(r) and r["wiki_id"] not in sw.WEB_PAGES]
        self.assertEqual(blank, [])
        ids = {r["wiki_id"] for r in rows}
        self.assertLessEqual(set(json.loads(sw.SEEN.read_text(encoding="utf-8"))), ids)


if __name__ == "__main__":
    unittest.main()
