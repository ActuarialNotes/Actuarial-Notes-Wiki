"""Tests for cia_programs.py, on a small page in the CIA's shape (the real page isn't committed)."""

import json
import unittest
from pathlib import Path

import cia_programs as cp

# The email is Cloudflare's encoding of "ab@cd.ef" under key 0x42.
EMAIL = '42' + ''.join(f'{ord(c) ^ 0x42:02x}' for c in 'ab@cd.ef')

PAGE = f'''<html><body>
<div class="accordions">
  <div class="accordions__dropdown dropdown">
    <button class="accordions__toggle">Université Exemple <i></i></button>
    <div class="accordions__content">
      <p><strong>Website:</strong> <a href="https://example.ca/act">https://example.ca/act</a></p>
      <p><strong>Name of actuarial science programs</strong></p>
      <ul><li data-x="1">Baccalauréat en actuariat</li><li>Maîtrise en actuariat</li></ul>
      <p><strong>Description</strong><br />Marketing words that are not kept.</p>
      <table><tbody>
        <tr><td><strong>Course Number</strong></td><td><strong>Course title</strong> <b>(offered in French)</b></td></tr>
        <tr><td>ACT 2242, et<br />ECN1000 ou<br />ECN1050</td><td>Finance corporative<br />Principes d&#8217;économie ou<br />Macro</td></tr>
        <tr><td>ACSC/STAT 116</td><td>Mathematics of Finance I</td></tr>
        <tr><td colspan="2">AND two of</td></tr>
        <tr><td>STA257 or STA237</td><td>Probability</td></tr>
      </tbody></table>
      <p>&nbsp;</p>
      <p><strong>Université Exemple – Graduate program</strong></p>
      <table><tbody>
        <tr><td>Course Number</td><td>Course title</td></tr>
        <tr><td>ACT-6114</td><td>Apprentissage statistique</td></tr>
      </tbody></table>
      <p>*Or any other W course. Write to <span class="__cf_email__" data-cfemail="{EMAIL}">[email&#160;protected]</span>.</p>
    </div>
  </div>
</div>
<p>Page text after the list, never a note.</p>
<div class="accordions">
  <div class="accordions__dropdown dropdown">
    <button>Accreditation Actuary job description</button>
    <div><p>No table here.</p></div>
  </div>
</div>
</body></html>'''


class TestCiaPrograms(unittest.TestCase):
    def setUp(self):
        self.data = cp.build(PAGE.encode('utf-8'), '2026-12-11')
        self.uni = self.data['universities'][0]

    def test_skips_blocks_with_no_table(self):
        self.assertEqual([u['name'] for u in self.data['universities']], ['Université Exemple'])

    def test_programs_and_website(self):
        self.assertEqual(self.uni['website'], 'https://example.ca/act')
        self.assertEqual(self.uni['programs'], ['Baccalauréat en actuariat', 'Maîtrise en actuariat'])
        self.assertNotIn('Marketing', json.dumps(self.data))

    def test_rows_keep_their_lines_and_words(self):
        row = self.uni['sections'][0]['rows'][0]
        self.assertEqual(row['number'], ['ACT 2242, et', 'ECN1000 ou', 'ECN1050'])
        self.assertEqual(row['title'], ['Finance corporative', 'Principes d’économie ou', 'Macro'])
        self.assertEqual(row['codes'], ['ACT2242', 'ECN1000', 'ECN1050'])

    def test_codes(self):
        rows = self.uni['sections'][0]['rows']
        self.assertEqual(rows[1]['codes'], ['ACSC116', 'STAT116'])
        self.assertEqual(rows[2], {'heading': 'AND two of'})
        self.assertEqual(rows[3]['codes'], ['STA257', 'STA237'])
        self.assertEqual(self.uni['sections'][1]['rows'][0]['codes'], ['ACT6114'])

    def test_sections_and_notes(self):
        self.assertEqual([s['label'] for s in self.uni['sections']], [None, 'Université Exemple – Graduate program'])
        self.assertEqual(self.uni['sections'][0]['header'], ['Course Number', 'Course title (offered in French)'])
        self.assertEqual(self.uni['notes'], ['*Or any other W course. Write to ab@cd.ef.'])

    def test_source(self):
        src = self.data['source']
        self.assertEqual(src['url'], cp.URL)
        self.assertEqual(len(src['sha256']), 64)
        self.assertEqual(src['read'], '2026-12-11')

    def test_committed_file_is_in_shape(self):
        out = json.loads(cp.OUT.read_text(encoding='utf-8'))
        self.assertGreaterEqual(len(out['universities']), 10)
        for u in out['universities']:
            self.assertTrue(u['programs'], u['name'])
            for s in u['sections']:
                for r in s['rows']:
                    if 'number' in r:
                        self.assertTrue(r['codes'], r)

    def test_a_page_with_no_universities_fails(self):
        with self.assertRaises(ValueError):
            cp.build(b'<html></html>', '2026-12-11')


if __name__ == '__main__':
    unittest.main()
