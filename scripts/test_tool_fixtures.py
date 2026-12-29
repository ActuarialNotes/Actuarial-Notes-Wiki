"""Tests for scripts/tool_fixtures.py — the parsers that read published worked
examples into Actuarial Tools fixtures. They run on text shaped like the PDFs'
own, so they need no PDF and no PyMuPDF."""

import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import tool_fixtures as tf  # noqa: E402


class ParseNumber(unittest.TestCase):
    def test_reads_the_ways_an_exhibit_prints_a_number(self):
        self.assertEqual(tf.parse_number(' 47,742,304'), 47742304)
        self.assertEqual(tf.parse_number('1.166'), 1.166)
        self.assertEqual(tf.parse_number('77.4%'), 0.774)
        self.assertEqual(tf.parse_number('- 2,829'), -2829)
        self.assertEqual(tf.parse_number('-6.2%'), -0.062)
        self.assertEqual(tf.parse_number('$469.88'), 469.88)

    def test_refuses_what_is_not_a_number(self):
        for token in ('Year', 'To Ult', '12 - 24', '(8)', ''):
            self.assertIsNone(tf.parse_number(token), token)


class Exhibits(unittest.TestCase):
    def test_year_rows_read_each_origin_until_the_stop_line(self):
        lines = ['1998', '1.000', '1.002', '1999', '1.004', 'Total', '2000', '9']
        self.assertEqual(tf.year_rows(lines, 0, 'Total'), {'1998': [1.0, 1.002], '1999': [1.004]})
        with self.assertRaises(ValueError):
            tf.year_rows(lines, 0, 'Total', width=2)

    def test_labelled_rows_keep_rows_and_skip_column_notes(self):
        text = '\n'.join([
            '(11) Selected Projected Loss and LAE Ratio', '61.9%',
            '(16) Indicated Rate Change', '-6.2%',
            '(2) From Current Rate Level Exhibit - 2',
            '(3) From Premium Trend Exhibit - 3',
            'A - 7',
        ])
        rows = tf.labelled_rows(text)
        self.assertEqual(rows['11'], {'label': 'Selected Projected Loss and LAE Ratio', 'value': 0.619})
        self.assertEqual(rows['16']['value'], -0.062)
        self.assertNotIn('2', rows)
        self.assertEqual(tf.werner_page(tf.lines_of(text)), 'A-7')

    def test_friedland_sheet1_reads_triangle_factors_averages_and_selections(self):
        # A two-age miniature of Chapter 7, Exhibit I, Sheet 1's layout.
        text = '\n'.join([
            'Chapter 7 - Development Technique', 'PART 1 - Data Triangle', 'Year',
            *['12', '24', '36', '48', '60', '72', '84', '96', '108', '120'],
            '1998', ' 100', ' 150',
            '1999', ' 110',
            'PART 2 - Age-to-Age Factors', 'Year', 'To Ult',
            '1998', '1.500',
            '1999',
            'PART 3 - Average Age-to-Age Factors', 'Averages', 'To Ult',
            'Simple Average', '  Latest 5', *['1.500'] * 9,
            'PART 4 - Selected Age-to-Age Factors', 'To Ult',
            'Selected', *['1.000'] * 10,
            'CDF to Ultimate', *['1.000'] * 10,
            'Percent Reported', *['100.0%'] * 10,
            '106',
        ])
        sheet = tf.friedland_ch7_sheet1(text)
        self.assertEqual(sheet['triangle']['origins'], ['1998', '1999'])
        self.assertEqual(sheet['triangle']['values'][1][:2], [110, None])
        self.assertEqual(sheet['factors'], {'1998': [1.5]})
        self.assertEqual(sheet['averages']['simple_latest_5'][0], 1.5)
        self.assertEqual(sheet['percent_reported'][0], 1.0)
        self.assertEqual(sheet['printed_page'], 106)


class ScenariosAndTextTables(unittest.TestCase):
    def test_scenario_blocks_split_on_each_heading(self):
        lines = ['Steady-State', '1999', '1', '2', '2000', '3', '4', 'Total', '9', '9',
                 'Increasing', '1999', '5', '6', '2000', '7', '8', 'Total', '9']
        blocks = tf.scenario_blocks(lines, 2, ['a', 'b'])
        self.assertEqual(list(blocks), ['Steady-State', 'Increasing'])
        self.assertEqual(blocks['Increasing'][1], {'origin': '2000', 'a': 7, 'b': 8})

    def test_text_table_stops_at_the_triangle_edge(self):
        # The page number after the last row is not part of the table.
        lines = ['Table 8 – Reported Claim Count Development Triangle', 'Accident', 'Year',
                 *['12', '24', '36', '48', '60', '72', '84'],
                 '2002', *['1'] * 7, '2003', *['2'] * 6, '2004', *['3'] * 5, '2005', *['4'] * 4,
                 '2006', *['5'] * 3, '2007', '6', '6', '2008', '7', '69']
        table = tf.text_table(lines, 'Table 8')
        self.assertEqual(table['origins'][-1], '2008')
        self.assertEqual(table['values'][-1], [7, None, None, None, None, None, None])


class FriedlandChapter5And15(unittest.TestCase):
    def test_listing_puts_each_number_in_the_column_it_is_aligned_to(self):
        # (x0, y0, x1, y1, text): claim 2 was reported in 2006, so its row has no 2005 cells.
        def line(y, cells):
            return [(x - 10, y, x, y + 8, text) for x, text in cells]
        words = [
            *line(448, [(236, '2005'), (290, 'Transactions'), (319, '2006'), (373, 'Transactions')]),
            *line(487.5, [(99, '1'), (151, 'Jan-5-05'), (199, 'Feb-1-05'), (235, '400'), (278, '200'), (318, '220'), (361, '0')]),
            *line(496.7, [(99, '2'), (154, 'Oct-28-05'), (202, 'May-15-06'), (318, '0'), (361.4, '1,000')]),
            *line(506, [(99, '3'), (154, 'Oct-15-06'), (202, 'Feb-2-07')]),
            *line(700, [(300, '54')]),
        ]
        listing = tf.friedland_ch5_listing(words)
        self.assertEqual(listing['years'], ['2005', '2006'])
        self.assertEqual(listing['printed_page'], 54)
        self.assertEqual([c['claim'] for c in listing['claims']], ['1', '2', '3'])
        self.assertEqual(listing['rows'], [
            {'claim': '1', 'accident': '2005-01-05', 'report': '2005-02-01', 'date': '2005-12-31', 'paid': 400, 'case': 200},
            {'claim': '1', 'accident': '2005-01-05', 'report': '2005-02-01', 'date': '2006-12-31', 'paid': 220, 'case': 0},
            {'claim': '2', 'accident': '2005-10-28', 'report': '2006-05-15', 'date': '2006-12-31', 'paid': 0, 'case': 1000},
        ])

    def test_listing_refuses_a_number_in_no_column(self):
        def line(y, cells):
            return [(x - 10, y, x, y + 8, text) for x, text in cells]
        words = [
            *line(448, [(236, '2005'), (290, 'Transactions')]),
            *line(487.5, [(99, '1'), (151, 'Jan-5-05'), (199, 'Feb-1-05'), (235, '400'), (278, '200')]),
            *line(496.7, [(99, '2'), (154, 'Mar-3-05'), (202, 'May-15-05'), (255, '7')]),
        ]
        with self.assertRaises(ValueError):
            tf.friedland_ch5_listing(words)

    def test_listing_dates_are_read_not_guessed(self):
        self.assertEqual(tf.listing_date('Dec-5-08'), '2008-12-05')
        for token in ('Dec-5-2008', '12/05/08', 'Foo-5-08', '15'):
            self.assertIsNone(tf.listing_date(token), token)

    def test_a_four_age_triangle_stops_at_its_edge(self):
        lines = ['Table 8 – Cumulative Paid Claim Triangle', 'Accident', 'Cumulative Paid Claims as of (months)', 'Year',
                 '12', '24', '36', '48', '2005', '600', '1,220', '1,520', '1,820', '2006', '460', '920', '1,150',
                 '2007', '660', '1,320', '2008', '700', '56']
        table = tf.friedland_ch5(['Table 8 – Cumulative Paid Claim Triangle'])('\n'.join(lines))['tables']['table_8']
        self.assertEqual(table['ages'], [12, 24, 36, 48])
        self.assertEqual(table['values'][-1], [700, None, None, None])

    def test_monitoring_test_reads_eight_columns_a_year_and_the_totals(self):
        text = '\n'.join(['(8)', '(9)', '2006', '2,952', '99.9%', '100.0%', '2,949', ' 3,030', ' 81', ' 3', ' 78',
                          '2007', '2,798', '88.0%', '99.9%', '2,463', ' 2,733', ' 270', ' 332', '- 62',
                          'Total', ' 5,750', ' 5,412', ' 5,763', ' 351', ' 335', ' 16', 'Column Notes:', '364'])
        exhibit = tf.friedland_ch15_monitoring(text)
        self.assertEqual(exhibit['rows'][1], {'origin': '2007', 'ultimate': 2798, 'p_start': 0.88, 'p_end': 0.999,
                                             'start': 2463, 'end': 2733, 'actual': 270, 'expected': 332, 'difference': -62})
        self.assertEqual(exhibit['totals']['difference'], 16)
        self.assertEqual(exhibit['printed_page'], 364)


class FriedlandChapter11(unittest.TestCase):
    def test_projection_reads_half_year_origins_and_its_totals(self):
        text = '\n'.join(['(6)', '(7)', '2007-2', '12', '4,627', '0.997', '4,613', '2,764', '12,751',
                          '2008-1', '6', '4,483', '1.036', '4,644', '3,061', '14,216', 'Total', '5,825', '26,967',
                          'Column Notes:', '221'])
        exhibit = tf.friedland_ch11_projection(text)
        self.assertEqual(exhibit['rows'][1], {'origin': '2008-1', 'age': 6, 'reported_severity': 4483, 'cdf': 1.036,
                                             'severity': 4644, 'counts': 3061, 'ultimate': 14216})
        self.assertEqual(exhibit['totals'], {'counts': 5825, 'ultimate': 26967})
        self.assertEqual(exhibit['printed_page'], 221)

    def test_unpaid_keeps_a_negative_ibnr(self):
        text = '\n'.join(['(7)', '2007-2', '12,854', '12,648', '12,751', '206', '- 103', '103', 'Total', '222'])
        self.assertEqual(tf.friedland_ch11_unpaid(text)['rows'][0]['ibnr'], -103)

    def test_a_row_short_of_its_columns_is_refused(self):
        with self.assertRaises(ValueError):
            tf.origin_rows(['2007-2', '1', '2', '2008-1', '3', '4', '5', 'Total'], 0, 'Total', 3)

    def test_two_year_exhibit_reads_each_numbered_line_once(self):
        text = '\n'.join(['Accident Year', '2007', '2008', '(1)', 'Payroll ($00)', '780,000', '740,000',
                          '(2)', 'Selected Frequency', '0.37%', '0.36%', '(8)', 'Estimated IBNR at 12/31/08', '-1,219,848', '11,508,260',
                          'Line Notes:', '(1) Based on U.S. workers compensation self-insurance experience.', '(3) = [(1) x (2)].', '239'])
        exhibit = tf.friedland_ch11_two_years('Chapter 11, Exhibit III, Sheet 10')(text)
        self.assertEqual(exhibit['origins'], ['2007', '2008'])
        self.assertEqual(exhibit['rows']['2'], {'label': 'Selected Frequency', 'values': [0.0037, 0.0036]})
        self.assertEqual(exhibit['rows']['8']['values'], [-1219848, 11508260])
        self.assertEqual(sorted(exhibit['rows']), ['1', '2', '8'])

    def test_two_year_exhibit_refuses_a_line_with_one_value(self):
        text = '\n'.join(['Accident Year', '2007', '2008', '(1)', 'Payroll ($00)', '780,000', '(2)', 'Selected Frequency', '0.37%', '0.36%', '239'])
        with self.assertRaises(ValueError):
            tf.friedland_ch11_two_years('x')(text)


class FriedlandChapter12(unittest.TestCase):
    PAGE = ['Accident', 'Case Outstanding as of (months)', 'Year', '12', '24', '36',
            '2005', '900', '500', '200', '2006', '950', '520', '2007', '990',
            'Accident', 'Incremental Paid Claims as of (months)', 'Year', '12', '24', '36',
            '2005', '400', '380', '290', '2006', '410', '400', '2007', '430', '270']

    def test_two_triangles_on_one_page_are_read_apart(self):
        lines = self.PAGE
        case = tf.titled_triangle(lines, 'Case Outstanding as of (months)', 3)
        paid = tf.titled_triangle(lines, 'Incremental Paid Claims as of (months)', 3)
        self.assertEqual(case['values'], [[900, 500, 200], [950, 520, None], [990, None, None]])
        # The page number after the last origin is not a cell of it.
        self.assertEqual(paid['values'], [[400, 380, 290], [410, 400, None], [430, None, None]])

    def test_a_triangle_missing_a_cell_is_refused(self):
        lines = [line for k, line in enumerate(self.PAGE) if k != 11]
        with self.assertRaises(ValueError):
            tf.titled_triangle(lines, 'Case Outstanding as of (months)', 3)

    def test_ratios_keep_the_ratio_to_ultimate_apart_from_the_selections(self):
        text = '\n'.join(['Simple Average', 'Latest 5', *['0.9'] * 9, 'Latest 3', *[f'0.{k}33' for k in range(1, 10)],
                          'Selected Ratio of Incremental Paid Claims to Previous Case Outstanding', '12', 'To Ult',
                          'Selected', *[f'0.{k}33' for k in range(1, 10)], '1.100', '271'])
        exhibit = tf.friedland_ch12_ratios('Chapter 12, Exhibit I, Sheet 2')(text)
        self.assertEqual(exhibit['latest_3'][0], 0.133)
        self.assertEqual(len(exhibit['selected']), 9)
        self.assertEqual(exhibit['to_ultimate'], 1.1)

    def test_unpaid_reads_the_totals_row_not_the_total_column_heading(self):
        text = '\n'.join(['IBNR', 'Total', '(1)', '(7)', '2006', '54,641', '43,606', '60,321', '11,035', '5,680', '16,715',
                          '2007', '48,854', '27,230', '62,471', '21,624', '13,617', '35,241',
                          'Total', '103,495', '70,836', '122,792', '32,659', '19,297', '51,956', 'Column Notes:', '274'])
        exhibit = tf.friedland_ch12_unpaid(text)
        self.assertEqual(exhibit['rows'][1]['ibnr'], 13617)
        self.assertEqual(exhibit['totals']['unpaid'], 51956)


class FriedlandChapter13(unittest.TestCase):
    def test_a_sheet_gives_only_the_triangles_asked_for(self):
        text = '\n'.join(['Accident', 'Closed Claim Counts as of (months)', 'Year', '12', '24', '1975', '3,516', '6,226', '1976', '3,230',
                          'Accident', 'Reported Claim Counts as of (months)', 'Year', '12', '24', '1975', '6,446', '7,884', '1976', '6,115', '305'])
        exhibit = tf.friedland_triangles('Chapter 13, Exhibit II, Sheet 2', {'closed_counts': 'Closed Claim Counts as of (months)'}, 2, 'counts')(text)
        self.assertEqual(exhibit['closed_counts']['values'], [[3516, 6226], [3230, None]])
        self.assertNotIn('reported_counts', exhibit)
        self.assertEqual(exhibit['printed_page'], 305)

    def test_case_adjusted_sheet_reads_its_trend_from_under_its_heading(self):
        def triangle(title):
            return ['Accident', title, 'Year', *[str(12 * k) for k in range(1, 9)],
                    *[cell for i in range(8) for cell in [str(1969 + i), *['1,000'] * (8 - i)]]]
        lines = [*triangle('Adjusted Average Case Outstanding as of (months)'), 'Selected Annual Severity Trend Rate', '15%',
                 *triangle('Adjusted Reported Claims as of (months)'), '299']
        exhibit = tf.friedland_ch13_case_adjusted('\n'.join(lines))
        self.assertEqual(exhibit['severity_trend'], 0.15)
        self.assertEqual(exhibit['adjusted_reported']['values'][-1], [1000] + [None] * 7)
        with self.assertRaises(ValueError):
            tf.friedland_ch13_case_adjusted('\n'.join(line for line in lines if line != '15%'))

    def test_ultimate_counts_are_read_by_year(self):
        text = '\n'.join(['(4)', '(5)', '1975', '24', '7,884', '1.021', '8,050', '1976', '12', '6,115', '1.221', '7,466', 'Total', '13,999', '15,516', '307'])
        self.assertEqual(tf.friedland_ch13_ultimate_counts(text)['rows'][1],
                         {'origin': '1976', 'age': 12, 'reported_counts': 6115, 'cdf': 1.221, 'ultimate_counts': 7466})


class FriedlandChapter17(unittest.TestCase):
    TEXT = '\n'.join(['Year', 'ULAE', 'Claims', 'Traditional', 'Kittel', '(1)', '(2)', '(3)', '(4)',
                      '2007', '13,143', '86,074', '0.153', '2008', '15,286', '105,466', '0.145', 'Total', '28,429', '191,540', '0.148',
                      '(8) Selected ULAE Ratio', '0.160', '0.115', '(9) Case Outstanding at 12/31/08', '292,130', '292,130',
                      '(11) Estimated Unpaid ULAE at 12/31/08', '41,587', 'Using Total IBNR',
                      'Column and Line Notes:', '(4) = [(2) / (3)].', '(8) Selected based on ULAE ratios in (4).', '414'])

    def test_years_totals_and_numbered_lines(self):
        exhibit = tf.friedland_ch17('Chapter 17, Exhibit IV, Sheet 2', '(4)', ['paid_ulae', 'paid', 'ratio'], '$000')(self.TEXT)
        self.assertEqual(exhibit['rows'][0], {'year': '2007', 'paid_ulae': 13143, 'paid': 86074, 'ratio': 0.153})
        self.assertEqual(exhibit['totals'], {'paid_ulae': 28429, 'paid': 191540, 'ratio': 0.148})
        self.assertEqual(exhibit['lines']['8'], {'label': 'Selected ULAE Ratio', 'values': [0.16, 0.115]})
        self.assertEqual(exhibit['lines']['11']['values'], [41587])
        self.assertEqual(exhibit['printed_page'], 414)

    def test_a_note_with_a_line_number_is_not_a_line(self):
        lines = tf.labelled_values(tf.lines_of(self.TEXT))
        self.assertEqual(sorted(lines, key=int), ['8', '9', '11'])


class WernerExhibits(unittest.TestCase):
    def test_rate_changes_keep_the_first_group_without_a_date(self):
        text = '\n'.join(['Cumulative', 'Rate Level', 'Index', 'A', '1.0000', '1.0000', 'B', '04/01/2011', '-5.0%', '0.9500', '0.9500', '(3) = 1.0 + (2)', 'A - 9'])
        groups = tf.werner_rate_changes(text)['groups']
        self.assertEqual(groups[0], {'group': 'A', 'date': None, 'change': None, 'index': 1.0, 'cumulative': 1.0})
        self.assertEqual(groups[1]['change'], -0.05)

    def test_assumptions_read_the_term_date_and_period(self):
        text = '\n'.join(['Appendix A:  Auto Indication', 'A-1', 'All policies are semi-annual, and the proposed effective date for the revised rates is January 1, 2017.', 'Rates are expected to be in effect for one year.'])
        a = tf.werner_assumptions('Appendix A')(text)
        self.assertEqual((a['term_months'], a['effective'], a['in_effect_months']), (6, '2017-01-01', 12))


if __name__ == '__main__':
    unittest.main()
