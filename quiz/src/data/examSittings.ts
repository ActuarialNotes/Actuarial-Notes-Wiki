export interface ExamSitting {
  examId: string
  /**
   * How it is sat: computer-based at a test centre, paper and pencil, or —
   * PCPA's second half — a project done remotely over the window.
   */
  format: 'CBT' | 'P/P' | 'Project'
  startDate: string       // ISO YYYY-MM-DD
  endDate: string | null  // null = single-day
  registrationDeadline: string | null
  /**
   * A test window the candidate books one day inside, months long — the CAS
   * DISCs' quarterly windows. Longer than `MAX_EXAM_WINDOW_DAYS`, yet a sitting
   * all the same, where an unmarked row that long is a registration span.
   */
  testWindow?: true
}

// All 2026 exam sittings sourced from Exam Database 2026-03-30.csv, with the
// rows for the exams the vault covers (P, FM, MAS-I, MAS-II, CAS 5–9, PCPA)
// checked against the publishers on 2026-09-27 — CAS's 2026 Syllabus of Basic
// Education and registration notices, SOA's exam schedule and per-sitting
// applications — and corrected where they disagreed. SOA's 2027 sittings (ASA
// and FSA tabs) and its November 2026 FSA days are transcribed from its exam
// schedule, which runs through December 2027 (read 2026-10-30). CAS's 2027
// windows are from "CAS Announces 2027 Exam Schedule" (2026-10-06), which
// leaves registration to be announced — those deadlines are null until it is. What each sitting's publisher says beyond the
// window (registration opening, refund deadlines, results) is in
// `examSittingDetails.ts`, with its sources.
// examId values match the app's canonical IDs from tracks.ts.
// Duplicate rows (regional variants that share the same sitting window) are included;
// getSittingsForExam() deduplicates by (startDate, endDate, format).
export const EXAM_SITTINGS: ExamSitting[] = [
  // ── CAS ──────────────────────────────────────────────────────────────────
  { examId: 'MAS-I',    format: 'CBT', startDate: '2026-01-28', endDate: '2026-02-03', registrationDeadline: '2026-01-08' },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2026-01-28', endDate: '2026-02-03', registrationDeadline: '2026-01-08' },
  // The DISCs' 2026 test windows, from the 2026 Syllabus of Basic Education
  // (Revision 1, 6/26/2026), "Examination Schedule for 2026 — Exams for CAS
  // DISCs through The Institutes": "When signing up for the course, candidates
  // will pick their desired exam window." It prints no registration deadline.
  { examId: 'CAS-DA',   format: 'CBT', startDate: '2026-01-15', endDate: '2026-03-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-IA',   format: 'CBT', startDate: '2026-01-15', endDate: '2026-03-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-RM',   format: 'CBT', startDate: '2026-01-15', endDate: '2026-03-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-DA',   format: 'CBT', startDate: '2026-04-15', endDate: '2026-06-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-IA',   format: 'CBT', startDate: '2026-04-15', endDate: '2026-06-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-RM',   format: 'CBT', startDate: '2026-04-15', endDate: '2026-06-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-DA',   format: 'CBT', startDate: '2026-07-15', endDate: '2026-09-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-IA',   format: 'CBT', startDate: '2026-07-15', endDate: '2026-09-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-RM',   format: 'CBT', startDate: '2026-07-15', endDate: '2026-09-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-DA',   format: 'CBT', startDate: '2026-10-15', endDate: '2026-12-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-IA',   format: 'CBT', startDate: '2026-10-15', endDate: '2026-12-15', registrationDeadline: null, testWindow: true },
  { examId: 'CAS-RM',   format: 'CBT', startDate: '2026-10-15', endDate: '2026-12-15', registrationDeadline: null, testWindow: true },
  // PCPA rows are the *project* windows; the exam half is sat on demand.
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2026-03-16', endDate: '2026-03-31', registrationDeadline: null },
  { examId: 'CAS-5',    format: 'CBT', startDate: '2026-04-14', endDate: '2026-04-21', registrationDeadline: '2026-03-25' },
  { examId: 'CAS-6',    format: 'CBT', startDate: '2026-04-14', endDate: '2026-04-21', registrationDeadline: '2026-03-25' },
  { examId: 'CAS-6',    format: 'CBT', startDate: '2026-04-14', endDate: '2026-04-21', registrationDeadline: '2026-03-25' }, // US variant — deduped at query time
  { examId: 'CAS-7',    format: 'CBT', startDate: '2026-04-14', endDate: '2026-04-21', registrationDeadline: '2026-03-25' },
  { examId: 'CAS-8',    format: 'CBT', startDate: '2026-04-14', endDate: '2026-04-21', registrationDeadline: '2026-03-25' },
  { examId: 'CAS-9',    format: 'CBT', startDate: '2026-04-14', endDate: '2026-04-21', registrationDeadline: '2026-03-25' },
  { examId: 'MAS-I',    format: 'CBT', startDate: '2026-04-22', endDate: '2026-05-01', registrationDeadline: '2026-03-25' },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2026-04-22', endDate: '2026-05-01', registrationDeadline: '2026-03-25' },
  // Registration closed June 1, not the standing calendar's June 8 (CAS's
  // "Registration Open for June 2026 PCPA Project" notice).
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2026-06-15', endDate: '2026-06-30', registrationDeadline: '2026-06-01' },
  { examId: 'MAS-I',    format: 'CBT', startDate: '2026-07-29', endDate: '2026-08-04', registrationDeadline: '2026-07-09' },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2026-07-29', endDate: '2026-08-04', registrationDeadline: '2026-07-09' },
  // September 15 per the PCPA page ("Project scheduled for September 15, 2026")
  // and the v.8 content outline; the Syllabus of Basic Education's table says
  // September 16. The info panel carries the disagreement as a note.
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2026-09-15', endDate: '2026-09-30', registrationDeadline: '2026-09-08' },
  { examId: 'CAS-5',    format: 'CBT', startDate: '2026-10-19', endDate: '2026-10-27', registrationDeadline: '2026-09-29' },
  { examId: 'CAS-6',    format: 'CBT', startDate: '2026-10-19', endDate: '2026-10-27', registrationDeadline: '2026-09-29' }, // Canada variant
  { examId: 'CAS-6',    format: 'CBT', startDate: '2026-10-19', endDate: '2026-10-27', registrationDeadline: '2026-09-29' }, // Intl variant — deduped
  { examId: 'CAS-6',    format: 'CBT', startDate: '2026-10-19', endDate: '2026-10-27', registrationDeadline: '2026-09-29' }, // US variant — deduped
  { examId: 'CAS-7',    format: 'CBT', startDate: '2026-10-19', endDate: '2026-10-27', registrationDeadline: '2026-09-29' },
  { examId: 'CAS-8',    format: 'CBT', startDate: '2026-10-19', endDate: '2026-10-27', registrationDeadline: '2026-09-29' },
  { examId: 'CAS-9',    format: 'CBT', startDate: '2026-10-19', endDate: '2026-10-27', registrationDeadline: '2026-09-29' },
  { examId: 'MAS-I',    format: 'CBT', startDate: '2026-10-28', endDate: '2026-11-05', registrationDeadline: '2026-09-29' },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2026-10-28', endDate: '2026-11-05', registrationDeadline: '2026-09-29' },
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2026-12-16', endDate: '2026-12-31', registrationDeadline: null },

  // ── SOA ──────────────────────────────────────────────────────────────────
  // FAM — long CBT window spanning two sittings
  { examId: 'FAM', format: 'CBT', startDate: '2025-10-23', endDate: '2026-10-29', registrationDeadline: '2026-09-22' },
  // FSA March sitting
  { examId: 'FSA-GH101',  format: 'CBT', startDate: '2026-03-03', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-GI101',  format: 'CBT', startDate: '2026-03-03', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-ILA101', format: 'CBT', startDate: '2026-03-03', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-INV201', format: 'CBT', startDate: '2026-03-03', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-RET101', format: 'CBT', startDate: '2026-03-03', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-CFE201', format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' }, // GH 201-C
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' }, // GH 201-U — deduped
  { examId: 'FSA-GI201',  format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' }, // ILA 201-I
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' }, // ILA 201-U — deduped
  { examId: 'FSA-INV101', format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-RET201', format: 'CBT', startDate: '2026-03-04', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-CP311',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-CP312',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-CP321',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-CP341',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-CP351',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-GH301',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-GI301',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-GI302',  format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-RET301', format: 'CBT', startDate: '2026-03-07', endDate: null, registrationDeadline: '2026-02-16' },
  { examId: 'FSA-CFE101', format: 'CBT', startDate: '2026-03-23', endDate: null, registrationDeadline: '2026-02-16' },
  // Spring sittings
  { examId: 'FM',     format: 'CBT', startDate: '2026-04-02', endDate: '2026-04-13', registrationDeadline: '2026-03-04' },
  { examId: 'PA',     format: 'CBT', startDate: '2026-04-14', endDate: '2026-04-17', registrationDeadline: null },
  { examId: 'ALTAM',  format: 'CBT', startDate: '2026-04-21', endDate: null,         registrationDeadline: null },
  { examId: 'ASTAM',  format: 'CBT', startDate: '2026-04-22', endDate: null,         registrationDeadline: null },
  // The CSV had these two formats swapped: CBT is the window, P/P the day.
  { examId: 'P',      format: 'CBT', startDate: '2026-05-08', endDate: '2026-05-19', registrationDeadline: '2026-04-08' },
  { examId: 'P',      format: 'P/P', startDate: '2026-05-08', endDate: null,         registrationDeadline: '2026-04-08' },
  { examId: 'SRM',    format: 'P/P', startDate: '2026-05-22', endDate: null,         registrationDeadline: null },
  { examId: 'SRM',    format: 'CBT', startDate: '2026-05-28', endDate: null,         registrationDeadline: '2026-04-21' },
  // The CSV had the CBT window as its last day alone.
  { examId: 'FM',     format: 'P/P', startDate: '2026-06-11', endDate: null,         registrationDeadline: '2026-05-06' },
  { examId: 'FM',     format: 'CBT', startDate: '2026-06-11', endDate: '2026-06-22', registrationDeadline: '2026-05-06' },
  // FSA July sitting
  { examId: 'FSA-GH101',  format: 'CBT', startDate: '2026-07-01', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-ILA101', format: 'CBT', startDate: '2026-07-01', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FAM',         format: 'P/P', startDate: '2026-07-01', endDate: null, registrationDeadline: null },
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2026-07-02', endDate: null, registrationDeadline: '2026-06-16' }, // GH 201-C
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2026-07-02', endDate: null, registrationDeadline: '2026-06-16' }, // GH 201-U — deduped
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2026-07-02', endDate: null, registrationDeadline: '2026-06-16' }, // ILA 201-I
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2026-07-02', endDate: null, registrationDeadline: '2026-06-16' }, // ILA 201-U — deduped
  { examId: 'FSA-CP341',  format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-CP351',  format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-GH301',  format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-GI301',  format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-GI302',  format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-INV201', format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-RET101', format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-RET201', format: 'CBT', startDate: '2026-07-03', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-GI101',  format: 'CBT', startDate: '2026-07-04', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-INV101', format: 'CBT', startDate: '2026-07-04', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'P',           format: 'CBT', startDate: '2026-07-08', endDate: '2026-07-19', registrationDeadline: '2026-06-10' },
  { examId: 'FSA-CFE101', format: 'CBT', startDate: '2026-07-20', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FSA-CFE201', format: 'CBT', startDate: '2026-07-20', endDate: null, registrationDeadline: '2026-06-16' },
  { examId: 'FAM',         format: 'CBT', startDate: '2026-07-27', endDate: null, registrationDeadline: '2026-06-02' },
  // Summer / fall sittings
  { examId: 'FM',  format: 'CBT', startDate: '2026-08-06', endDate: '2026-08-17', registrationDeadline: '2026-07-08' },
  { examId: 'SRM', format: 'CBT', startDate: '2026-09-02', endDate: '2026-09-08', registrationDeadline: '2026-08-05' },
  { examId: 'SRM', format: 'P/P', startDate: '2026-09-02', endDate: null,         registrationDeadline: null },
  { examId: 'P',   format: 'CBT', startDate: '2026-09-10', endDate: '2026-09-21', registrationDeadline: '2026-08-12' },
  { examId: 'P',   format: 'P/P', startDate: '2026-09-10', endDate: null,         registrationDeadline: '2026-08-12' },
  { examId: 'FM',  format: 'CBT', startDate: '2026-10-01', endDate: '2026-10-12', registrationDeadline: '2026-09-02' },
  { examId: 'FM',  format: 'P/P', startDate: '2026-10-01', endDate: null,         registrationDeadline: '2026-09-02' },
  { examId: 'PA',    format: 'CBT', startDate: '2026-10-13', endDate: '2026-10-16', registrationDeadline: '2026-09-07' },
  { examId: 'ALTAM', format: 'CBT', startDate: '2026-10-21', endDate: null,         registrationDeadline: '2026-09-14' },
  { examId: 'ASTAM', format: 'CBT', startDate: '2026-10-22', endDate: null,         registrationDeadline: '2026-09-14' },
  { examId: 'FAM',   format: 'P/P', startDate: '2026-10-23', endDate: null,         registrationDeadline: null },
  { examId: 'P',     format: 'CBT', startDate: '2026-11-04', endDate: '2026-11-15', registrationDeadline: '2026-09-30' },
  // FSA November sitting — dates per SOA's exam schedule (read 2026-10-30,
  // which corrected the CSV's Nov 6–29 days). The page shows registration as
  // "Closed"; the deadline is the CSV's.
  { examId: 'FSA-CFE101', format: 'CBT', startDate: '2026-11-16', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-INV201', format: 'CBT', startDate: '2026-11-16', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-GH101',  format: 'CBT', startDate: '2026-11-17', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-ILA101', format: 'CBT', startDate: '2026-11-17', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2026-11-18', endDate: null, registrationDeadline: '2026-10-13' }, // GH 201-C
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2026-11-18', endDate: null, registrationDeadline: '2026-10-13' }, // GH 201-U — deduped
  { examId: 'FSA-GH301',  format: 'CBT', startDate: '2026-11-18', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2026-11-18', endDate: null, registrationDeadline: '2026-10-13' }, // ILA 201-I
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2026-11-18', endDate: null, registrationDeadline: '2026-10-13' }, // ILA 201-U — deduped
  { examId: 'FSA-CP311',  format: 'CBT', startDate: '2026-11-19', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-CP312',  format: 'CBT', startDate: '2026-11-19', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-CP321',  format: 'CBT', startDate: '2026-11-19', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-CP351',  format: 'CBT', startDate: '2026-11-19', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-RET101', format: 'CBT', startDate: '2026-11-19', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-RET301', format: 'CBT', startDate: '2026-11-19', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-GI101',  format: 'CBT', startDate: '2026-11-20', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-GI201',  format: 'CBT', startDate: '2026-11-20', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FSA-INV101', format: 'CBT', startDate: '2026-11-20', endDate: null, registrationDeadline: '2026-10-13' },
  { examId: 'FM', format: 'CBT', startDate: '2026-12-03', endDate: '2026-12-14', registrationDeadline: '2026-11-04' },

  // ── SOA 2027 — the exam schedule's ASA tab, "through December 2027" ───────
  { examId: 'P',  format: 'CBT', startDate: '2027-01-14', endDate: '2027-01-25', registrationDeadline: '2026-12-15' },
  { examId: 'P',  format: 'P/P', startDate: '2027-01-14', endDate: null,         registrationDeadline: '2026-12-15' },
  { examId: 'FM', format: 'CBT', startDate: '2027-02-04', endDate: '2027-02-15', registrationDeadline: '2027-01-05' },
  { examId: 'FM', format: 'P/P', startDate: '2027-02-04', endDate: null,         registrationDeadline: '2027-01-05' },
  { examId: 'P',  format: 'CBT', startDate: '2027-03-01', endDate: '2027-03-12', registrationDeadline: '2027-02-02' },
  { examId: 'FM', format: 'CBT', startDate: '2027-04-01', endDate: '2027-04-12', registrationDeadline: '2027-03-02' },
  { examId: 'P',  format: 'CBT', startDate: '2027-05-07', endDate: '2027-05-18', registrationDeadline: '2027-04-06' },
  { examId: 'P',  format: 'P/P', startDate: '2027-05-07', endDate: null,         registrationDeadline: '2027-04-06' },
  { examId: 'FM', format: 'CBT', startDate: '2027-06-10', endDate: '2027-06-21', registrationDeadline: '2027-05-11' },
  { examId: 'FM', format: 'P/P', startDate: '2027-06-10', endDate: null,         registrationDeadline: '2027-05-11' },
  { examId: 'P',  format: 'CBT', startDate: '2027-07-01', endDate: '2027-07-12', registrationDeadline: '2027-06-01' },
  { examId: 'FM', format: 'CBT', startDate: '2027-08-05', endDate: '2027-08-16', registrationDeadline: '2027-07-06' },
  { examId: 'P',  format: 'CBT', startDate: '2027-09-16', endDate: '2027-09-27', registrationDeadline: '2027-08-17' },
  { examId: 'P',  format: 'P/P', startDate: '2027-09-16', endDate: null,         registrationDeadline: '2027-08-17' },
  { examId: 'FM', format: 'CBT', startDate: '2027-10-01', endDate: '2027-10-12', registrationDeadline: '2027-08-31' },
  { examId: 'FM', format: 'P/P', startDate: '2027-10-01', endDate: null,         registrationDeadline: '2027-08-31' },
  { examId: 'P',  format: 'CBT', startDate: '2027-11-03', endDate: '2027-11-14', registrationDeadline: '2027-10-05' },
  { examId: 'FM', format: 'CBT', startDate: '2027-12-02', endDate: '2027-12-13', registrationDeadline: '2027-11-02' },

  // ── SOA 2027 — the other ASA exams (exam schedule, read 2026-10-30) ─────
  { examId: 'SRM',   format: 'CBT', startDate: '2027-01-05', endDate: '2027-01-11', registrationDeadline: '2026-12-08' },
  { examId: 'SRM',   format: 'P/P', startDate: '2027-01-05', endDate: null,         registrationDeadline: '2026-12-08' },
  { examId: 'FAM',   format: 'CBT', startDate: '2027-02-18', endDate: '2027-02-24', registrationDeadline: '2027-01-19' },
  { examId: 'FAM',   format: 'P/P', startDate: '2027-02-18', endDate: null,         registrationDeadline: '2027-01-19' },
  { examId: 'PA',    format: 'CBT', startDate: '2027-04-13', endDate: '2027-04-16', registrationDeadline: '2027-03-16' },
  { examId: 'ALTAM', format: 'CBT', startDate: '2027-04-20', endDate: null,         registrationDeadline: '2027-03-22' },
  { examId: 'ASTAM', format: 'CBT', startDate: '2027-04-21', endDate: null,         registrationDeadline: '2027-03-22' },
  { examId: 'SRM',   format: 'CBT', startDate: '2027-05-21', endDate: '2027-05-27', registrationDeadline: '2027-04-20' },
  { examId: 'SRM',   format: 'P/P', startDate: '2027-05-21', endDate: null,         registrationDeadline: '2027-04-20' },
  { examId: 'FAM',   format: 'CBT', startDate: '2027-07-13', endDate: '2027-07-19', registrationDeadline: '2027-06-15' },
  { examId: 'FAM',   format: 'P/P', startDate: '2027-07-13', endDate: null,         registrationDeadline: '2027-06-15' },
  { examId: 'SRM',   format: 'CBT', startDate: '2027-09-07', endDate: '2027-09-13', registrationDeadline: '2027-08-10' },
  { examId: 'SRM',   format: 'P/P', startDate: '2027-09-07', endDate: null,         registrationDeadline: '2027-08-10' },
  { examId: 'PA',    format: 'CBT', startDate: '2027-10-12', endDate: '2027-10-15', registrationDeadline: '2027-09-14' },
  { examId: 'ALTAM', format: 'CBT', startDate: '2027-10-19', endDate: null,         registrationDeadline: '2027-09-20' },
  { examId: 'ASTAM', format: 'CBT', startDate: '2027-10-20', endDate: null,         registrationDeadline: '2027-09-20' },
  { examId: 'FAM',   format: 'CBT', startDate: '2027-10-22', endDate: '2027-10-28', registrationDeadline: '2027-09-21' },
  { examId: 'FAM',   format: 'P/P', startDate: '2027-10-22', endDate: null,         registrationDeadline: '2027-09-21' },

  // ── SOA 2027 — the exam schedule's FSA tab (read 2026-10-30) ────────────
  // FSA March sitting
  { examId: 'FSA-CFE101', format: 'CBT', startDate: '2027-03-15', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-CFE201', format: 'CBT', startDate: '2027-03-15', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-INV201', format: 'CBT', startDate: '2027-03-15', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-GH101',  format: 'CBT', startDate: '2027-03-16', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-ILA101', format: 'CBT', startDate: '2027-03-16', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2027-03-17', endDate: null, registrationDeadline: '2027-02-15' }, // GH 201-C
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2027-03-17', endDate: null, registrationDeadline: '2027-02-15' }, // GH 201-U — deduped
  { examId: 'FSA-GH301',  format: 'CBT', startDate: '2027-03-17', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2027-03-17', endDate: null, registrationDeadline: '2027-02-15' }, // ILA 201-I
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2027-03-17', endDate: null, registrationDeadline: '2027-02-15' }, // ILA 201-U — deduped
  { examId: 'FSA-CP311',  format: 'CBT', startDate: '2027-03-18', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-CP312',  format: 'CBT', startDate: '2027-03-18', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-CP341',  format: 'CBT', startDate: '2027-03-18', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-CP351',  format: 'CBT', startDate: '2027-03-18', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-GI301',  format: 'CBT', startDate: '2027-03-18', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-RET101', format: 'CBT', startDate: '2027-03-18', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-RET201', format: 'CBT', startDate: '2027-03-18', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-GI101',  format: 'CBT', startDate: '2027-03-19', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-GI201',  format: 'CBT', startDate: '2027-03-19', endDate: null, registrationDeadline: '2027-02-15' },
  { examId: 'FSA-INV101', format: 'CBT', startDate: '2027-03-19', endDate: null, registrationDeadline: '2027-02-15' },
  // FSA July sitting
  { examId: 'FSA-CFE101', format: 'CBT', startDate: '2027-07-26', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-CFE201', format: 'CBT', startDate: '2027-07-26', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-INV201', format: 'CBT', startDate: '2027-07-26', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-GH101',  format: 'CBT', startDate: '2027-07-27', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-ILA101', format: 'CBT', startDate: '2027-07-27', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2027-07-28', endDate: null, registrationDeadline: '2027-06-28' }, // GH 201-C
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2027-07-28', endDate: null, registrationDeadline: '2027-06-28' }, // GH 201-U — deduped
  { examId: 'FSA-GH301',  format: 'CBT', startDate: '2027-07-28', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2027-07-28', endDate: null, registrationDeadline: '2027-06-28' }, // ILA 201-I
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2027-07-28', endDate: null, registrationDeadline: '2027-06-28' }, // ILA 201-U — deduped
  { examId: 'FSA-CP321',  format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-CP341',  format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-CP351',  format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-GI301',  format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-GI302',  format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-RET101', format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-RET201', format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-RET301', format: 'CBT', startDate: '2027-07-29', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-GI101',  format: 'CBT', startDate: '2027-07-30', endDate: null, registrationDeadline: '2027-06-28' },
  { examId: 'FSA-INV101', format: 'CBT', startDate: '2027-07-30', endDate: null, registrationDeadline: '2027-06-28' },
  // FSA November sitting
  { examId: 'FSA-CFE101', format: 'CBT', startDate: '2027-11-15', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-CFE201', format: 'CBT', startDate: '2027-11-15', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-INV201', format: 'CBT', startDate: '2027-11-15', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-GH101',  format: 'CBT', startDate: '2027-11-16', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-ILA101', format: 'CBT', startDate: '2027-11-16', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2027-11-17', endDate: null, registrationDeadline: '2027-10-18' }, // GH 201-C
  { examId: 'FSA-GH201',  format: 'CBT', startDate: '2027-11-17', endDate: null, registrationDeadline: '2027-10-18' }, // GH 201-U — deduped
  { examId: 'FSA-GH301',  format: 'CBT', startDate: '2027-11-17', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2027-11-17', endDate: null, registrationDeadline: '2027-10-18' }, // ILA 201-I
  { examId: 'FSA-ILA201', format: 'CBT', startDate: '2027-11-17', endDate: null, registrationDeadline: '2027-10-18' }, // ILA 201-U — deduped
  { examId: 'FSA-CP311',  format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-CP312',  format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-CP321',  format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-CP341',  format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-CP351',  format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-GI302',  format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-RET101', format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-RET301', format: 'CBT', startDate: '2027-11-18', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-GI101',  format: 'CBT', startDate: '2027-11-19', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-GI201',  format: 'CBT', startDate: '2027-11-19', endDate: null, registrationDeadline: '2027-10-18' },
  { examId: 'FSA-INV101', format: 'CBT', startDate: '2027-11-19', endDate: null, registrationDeadline: '2027-10-18' },

  // ── CAS 2027 — "CAS Announces 2027 Exam Schedule" (2026-10-06) ──────────
  // Registration windows are "to be announced in the Syllabus of Basic
  // Education in the coming months", so no deadline is set yet.
  { examId: 'MAS-I',    format: 'CBT', startDate: '2027-01-27', endDate: '2027-02-02', registrationDeadline: null },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2027-01-27', endDate: '2027-02-02', registrationDeadline: null },
  // PCPA rows are the *project* windows; the exam half is sat on demand.
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2027-03-16', endDate: '2027-03-31', registrationDeadline: null },
  { examId: 'CAS-5',    format: 'CBT', startDate: '2027-04-13', endDate: '2027-04-20', registrationDeadline: null },
  { examId: 'CAS-6',    format: 'CBT', startDate: '2027-04-13', endDate: '2027-04-20', registrationDeadline: null }, // 6C, 6U — Exam 6I is sat in the fall only
  { examId: 'CAS-7',    format: 'CBT', startDate: '2027-04-13', endDate: '2027-04-20', registrationDeadline: null },
  { examId: 'CAS-8',    format: 'CBT', startDate: '2027-04-13', endDate: '2027-04-20', registrationDeadline: null },
  { examId: 'CAS-9',    format: 'CBT', startDate: '2027-04-13', endDate: '2027-04-20', registrationDeadline: null },
  { examId: 'MAS-I',    format: 'CBT', startDate: '2027-04-21', endDate: '2027-05-03', registrationDeadline: null },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2027-04-21', endDate: '2027-05-03', registrationDeadline: null },
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2027-06-15', endDate: '2027-06-30', registrationDeadline: null },
  { examId: 'MAS-I',    format: 'CBT', startDate: '2027-07-28', endDate: '2027-08-03', registrationDeadline: null },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2027-07-28', endDate: '2027-08-03', registrationDeadline: null },
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2027-09-15', endDate: '2027-09-30', registrationDeadline: null },
  { examId: 'CAS-5',    format: 'CBT', startDate: '2027-10-18', endDate: '2027-10-26', registrationDeadline: null },
  { examId: 'CAS-6',    format: 'CBT', startDate: '2027-10-18', endDate: '2027-10-26', registrationDeadline: null }, // 6C, 6I, 6U
  { examId: 'CAS-7',    format: 'CBT', startDate: '2027-10-18', endDate: '2027-10-26', registrationDeadline: null },
  { examId: 'CAS-8',    format: 'CBT', startDate: '2027-10-18', endDate: '2027-10-26', registrationDeadline: null },
  { examId: 'CAS-9',    format: 'CBT', startDate: '2027-10-18', endDate: '2027-10-26', registrationDeadline: null },
  { examId: 'MAS-I',    format: 'CBT', startDate: '2027-10-27', endDate: '2027-11-04', registrationDeadline: null },
  { examId: 'MAS-II',   format: 'CBT', startDate: '2027-10-27', endDate: '2027-11-04', registrationDeadline: null },
  { examId: 'CAS-PCPA', format: 'Project', startDate: '2027-12-16', endDate: '2027-12-31', registrationDeadline: null },
]

/**
 * Returns upcoming sittings for an exam, deduplicated and sorted by startDate.
 * A sitting is considered upcoming if its endDate (or startDate for single-day) >= today.
 */
export function getSittingsForExam(examId: string, today = new Date()): ExamSitting[] {
  const todayISO = today.toISOString().slice(0, 10)
  const seen = new Set<string>()
  return EXAM_SITTINGS
    .filter(s => s.examId === examId)
    .filter(s => (s.endDate ?? s.startDate) >= todayISO)
    .filter(s => {
      const key = sittingKey(s)
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
}

/** Returns true if the given ISO date falls within any known sitting window for this exam. */
export function isValidSittingDate(examId: string, date: string): boolean {
  return EXAM_SITTINGS.some(s => {
    if (s.examId !== examId) return false
    if (s.endDate) return date >= s.startDate && date <= s.endDate
    return date === s.startDate
  })
}

export interface ExamVariant {
  id: string
  label: string
}

/** Exams that have regional variants the user must choose between during onboarding. */
export const LOCALIZED_EXAMS: Record<string, ExamVariant[]> = {
  'CAS-6': [
    { id: 'US',  label: 'United States' },
    { id: 'CA',  label: 'Canada' },
    { id: 'INT', label: 'International' },
    { id: 'TW',  label: 'Taipei' },
  ],
}

/** Maps a localized exam's chosen variant ID to the wiki examId whose syllabus matches it. */
export const LOCALIZED_EXAM_VARIANT_IDS: Record<string, Record<string, string>> = {
  'CAS-6': { US: '6U', CA: '6C', INT: '6I', TW: '6T' },
}

/**
 * For exams with regional variants (e.g. CAS-6's "6C"/"6U" syllabi), returns true if
 * `examId` is the syllabus matching the user's selected `variant` for `progressKey`.
 * Exams without variants, or with no variant selected yet, always match.
 */
export function matchesSelectedVariant(progressKey: string, examId: string, variant: string | null | undefined): boolean {
  const variantMap = LOCALIZED_EXAM_VARIANT_IDS[progressKey]
  if (!variantMap || !variant) return true
  const expectedExamId = variantMap[variant]
  return !expectedExamId || examId === expectedExamId
}

/** Formats a sitting's date range for display, e.g. "Jul 8–19, 2026" or "Jul 27, 2026" */
export function formatSittingDate(sitting: ExamSitting): string {
  const start = new Date(sitting.startDate + 'T00:00:00')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  if (!sitting.endDate) {
    return `${months[start.getMonth()]} ${start.getDate()}, ${start.getFullYear()}`
  }
  const end = new Date(sitting.endDate + 'T00:00:00')
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${months[start.getMonth()]} ${start.getDate()}–${end.getDate()}, ${start.getFullYear()}`
  }
  return `${months[start.getMonth()]} ${start.getDate()} – ${months[end.getMonth()]} ${end.getDate()}, ${end.getFullYear()}`
}

/** Whether `date` (ISO YYYY-MM-DD) falls inside the sitting's window. */
export function sittingContains(sitting: ExamSitting, date: string | null | undefined): boolean {
  if (!date) return false
  if (sitting.endDate) return date >= sitting.startDate && date <= sitting.endDate
  return date === sitting.startDate
}

/**
 * The sitting a study guide is being read *for* — its version. The reader's
 * own exam date wins when it lands in one of the upcoming sittings; otherwise
 * it is the next sitting. Null when no upcoming sitting is known, in which case
 * the page names no version rather than inventing one.
 */
export function currentSitting(sittings: ExamSitting[], targetDate: string | null | undefined): ExamSitting | null {
  return sittings.find(s => sittingContains(s, targetDate)) ?? sittings[0] ?? null
}

/** One sitting's identity — the same triple `getSittingsForExam` dedupes on. */
export function sittingKey(sitting: ExamSitting): string {
  return `${sitting.startDate}|${sitting.endDate ?? ''}|${sitting.format}`
}

/**
 * The version a study guide shows, given the reader's recorded exam date (only
 * for a tracked exam) and the sitting they last picked from the version menu.
 *
 * The record decides, since it is what the study plan paces to; the pick only
 * breaks a tie inside it — Exam P's paper day falls inside its CBT window, so a
 * date alone can't say which of the two was chosen. With no record, the pick
 * stands on its own, and with neither it is the next sitting.
 */
export function selectVersion(
  sittings: ExamSitting[],
  recordDate: string | null | undefined,
  pickedKey: string | null | undefined,
): ExamSitting | null {
  const picked = pickedKey ? sittings.find(s => sittingKey(s) === pickedKey) : undefined
  if (recordDate) {
    if (picked && sittingContains(picked, recordDate)) return picked
    return currentSitting(sittings, recordDate)
  }
  return picked ?? currentSitting(sittings, null)
}

/**
 * Longest span, in days, that `examWindowFor` treats as one sitting's window.
 * The CAS and SOA CBT windows run one to two weeks (PCPA's project window about
 * a fortnight); a row that spans more is a registration span covering several
 * sittings (FAM's Oct 2025 – Oct 2026 row), not a window anyone sits in —
 * unless the row is marked `testWindow` (the DISCs' quarterly windows).
 */
export const MAX_EXAM_WINDOW_DAYS = 31

/** An exam's sitting window: the first and last day it can be sat, ISO. */
export interface ExamWindow {
  start: string
  end: string
}

/**
 * The published window the reader's exam date falls in — the stretch the
 * Dashboard's schedule strip shades around exam day. Past sittings count too
 * (a date that has gone by still sat in its window). Where two rows contain the
 * date (Exam P's paper day inside its CBT window) the wider window wins; a row
 * longer than `MAX_EXAM_WINDOW_DAYS` is not a window. Null when the date is in
 * no known window — the exam day is then the whole of it, and nothing is
 * shaded that the sittings table doesn't say.
 */
export function examWindowFor(
  examId: string,
  examDate: string | null | undefined,
  sittings: ExamSitting[] = EXAM_SITTINGS,
): ExamWindow | null {
  if (!examDate) return null
  let best: ExamWindow | null = null
  let bestDays = -1
  for (const s of sittings) {
    if (s.examId !== examId || !s.endDate || !sittingContains(s, examDate)) continue
    const days = Math.round(
      (Date.parse(s.endDate + 'T00:00:00Z') - Date.parse(s.startDate + 'T00:00:00Z')) / 86400000,
    ) + 1
    if ((days > MAX_EXAM_WINDOW_DAYS && !s.testWindow) || days <= bestDays) continue
    best = { start: s.startDate, end: s.endDate }
    bestDays = days
  }
  return best
}

/** A sitting named as a version: its month and year, e.g. "Nov 2026". */
export function sittingVersionLabel(sitting: ExamSitting): string {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const [year, month] = sitting.startDate.split('-').map(Number)
  return `${months[month - 1]} ${year}`
}
