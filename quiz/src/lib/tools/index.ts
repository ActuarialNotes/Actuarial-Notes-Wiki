/**
 * The Actuarial Tools engine (docs/actuarial-tools.md). This module is the
 * whole public surface: the app imports it, and `npm run tools:bundle` bundles
 * it into `quiz/api/_tools/engine.js` for the MCP connector, so a person and an
 * agent run the same code (R1).
 */

export { TOOLS, AREAS, ENGINE_VERSION, toolById, toolBySlug, toolPath, toolSearchText, toolSlug } from './registry'
export { MAX_BATCH_RUNS, runBatch, runTool, type BatchResult, type BatchRunResult } from './run'
export { describeTool, inputSchema, sourceLine, toolSummary } from './schema'
export { CHECKS, FILED_CHECKS, checksFor, checkedValueCount, runQuestionCheck, verifyCheck, type SourceRef } from './checks'
export { QUESTION_CHECKS, type QuestionCheck } from './questionChecks'
export { defaultInput, evaluateArithmetic, normalizeInput, readNumber, readerMessage } from './input'
export { formatValue, tileText } from './format'
export { decodeRunInput, encodeRunInput, runPath, toolBasePath } from './share'
export { ToolInputError } from './types'
export type * from './types'
export { DATASETS, datasetsFor, type Dataset } from './data/datasets'
export {
  assumptionRef,
  bankFigure,
  bankFigures,
  figuresFitting,
  figuresFor,
  installAssumptionBank,
  printedFigure,
  sourceOf,
  uncheckedWarning,
  unitFits,
  type AssumptionSource,
  type BankFigure,
} from './bank'
export {
  FILINGS_DATASET,
  MCT_LINES,
  filedCell,
  filedPlace,
  filedRef,
  filedRefOf,
  filedValue,
  filersIn,
  filingLine,
  filingPeriods,
  filingsDataset,
  filingsInstalled,
  installFilings,
  institutionName,
  isBranch,
  periodLabel,
  type FiledCell,
  type FiledSource,
  type FilingsFile,
} from './filings'
