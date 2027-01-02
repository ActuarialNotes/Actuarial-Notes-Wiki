import { compareExams } from './examColors'
import { upgradeExamLabel } from './upgradeExam'
import { wikiExamIdToProgressKey, type WikiExamSyllabus } from './wikiParser'

/**
 * An exam as an employer's form names it: "Exam P (SOA)", "Exam 5 (CAS)". The
 * body is the one in the syllabus page's file name.
 */
export function invoiceExamName(syllabus: Pick<WikiExamSyllabus, 'examId' | 'fileName'>): string {
  const body = syllabus.fileName?.match(/\((SOA|CAS|CIA)\)/)?.[1]
  return body ? `${upgradeExamLabel(syllabus)} (${body})` : upgradeExamLabel(syllabus)
}

/** Every exam's name to choose from, the reader's own apart, each once and in ladder order. */
export function invoiceExamChoices(
  syllabi: readonly Pick<WikiExamSyllabus, 'examId' | 'fileName'>[],
  own: readonly Pick<WikiExamSyllabus, 'examId' | 'fileName'>[],
): { own: string[]; others: string[] } {
  const names = (list: typeof syllabi) => [...new Set(
    [...list]
      .sort((a, b) => compareExams(wikiExamIdToProgressKey(a.examId), wikiExamIdToProgressKey(b.examId)))
      .map(invoiceExamName),
  )]
  const mine = names(own)
  return { own: mine, others: names(syllabi).filter(name => !mine.includes(name)) }
}
