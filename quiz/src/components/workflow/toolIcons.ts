import {
  Activity, Anchor, ArrowRight, ArrowUpRight, ArrowUpToLine, BadgeCheck, Banknote, BarChart3, Building2, CalendarClock, CalendarRange,
  ChevronsRight, ClipboardCheck, Clock, Coins, Contrast, Database, Divide, Equal, FileText, FolderOpen, Footprints, Gauge, GitMerge,
  HeartPulse, Home, Landmark, LineChart, Link2, List, Percent, PieChart, Receipt, RefreshCw, Repeat, Ruler, Scale, Shield, ShieldCheck,
  ShoppingCart, Sigma, Sprout, Sunrise, Table2, Tag, Target, Ticket, Timer, TrendingDown, TrendingUp, Triangle, Undo2, Wallet, Waves,
  Workflow as WorkflowIcon, Wrench, X, type LucideIcon,
} from 'lucide-react'
import type { PracticeArea, ToolSpec } from '@/lib/tools'
import { isDocument, stepTool, type WorkflowStep } from '@/lib/workflow'

/** The icon of each practice area on the Workflows library. */
export const AREA_ICON: Record<PracticeArea, LucideIcon> = {
  data: Database,
  reserving: Triangle,
  ratemaking: Tag,
  distributions: BarChart3,
  credibility: Scale,
  finance: Landmark,
  capital: Shield,
  general: Wrench,
}

/** A tool's own icon, by its id. One without an entry takes its area's (`toolIcon`). */
const TOOL_ICON: Record<string, LucideIcon> = {
  'data.life_table': HeartPulse,
  'data.price_index': ShoppingCart,
  'data.yield_curve': TrendingUp,
  'data.insurer_return': FileText,
  'data.insurer_comparison': Building2,
  'reserving.claim_triangle': List,
  'reserving.ratio_triangle': Divide,
  'reserving.case_adequacy_adjustment': ClipboardCheck,
  'reserving.settlement_rate_adjustment': Timer,
  'reserving.age_to_age_factors': ArrowRight,
  'reserving.development_to_ultimate': ChevronsRight,
  'reserving.chain_ladder': Link2,
  'reserving.expected_claims': Target,
  'reserving.bornhuetter_ferguson': GitMerge,
  'reserving.benktander': Repeat,
  'reserving.cape_cod': Anchor,
  'reserving.frequency_severity': X,
  'reserving.case_outstanding_development': FolderOpen,
  'reserving.ulae_classical': Receipt,
  'reserving.ulae_kittel': Wallet,
  'reserving.expected_emergence': Sunrise,
  'ratemaking.earned_premium': CalendarRange,
  'ratemaking.on_level_factors': Ruler,
  'ratemaking.trend_fit': LineChart,
  'ratemaking.combined_trend': Activity,
  'ratemaking.trend_factor': ArrowUpRight,
  'ratemaking.two_step_trend': Footprints,
  'ratemaking.expense_ratios': PieChart,
  'ratemaking.permissible_loss_ratio': Gauge,
  'ratemaking.loss_ratio_method': Percent,
  'ratemaking.pure_premium_method': Coins,
  'ratemaking.credibility_weighting': Scale,
  'distributions.distribution': BarChart3,
  'distributions.limited_expected_value': ArrowUpToLine,
  'distributions.expected_payment': Banknote,
  'credibility.full_credibility_standard': BadgeCheck,
  'credibility.partial_credibility': Contrast,
  'credibility.buhlmann_credibility': Sigma,
  'finance.interest_converter': RefreshCw,
  'finance.annuity': CalendarClock,
  'finance.present_value': Clock,
  'finance.internal_rate_of_return': Undo2,
  'finance.loan_schedule': Home,
  'finance.bond_price': Ticket,
  'finance.bond_yield': Sprout,
  'finance.bond_amortization': TrendingDown,
  'finance.duration_convexity': Waves,
  'finance.redington_immunization': ShieldCheck,
  'capital.mct_ratio': Shield,
  'general.reconcile': Equal,
  'general.column_arithmetic': Table2,
}

/** The icon a tool is drawn with on the library. */
export function toolIcon(spec: Pick<ToolSpec, 'id' | 'area'>): LucideIcon {
  return TOOL_ICON[spec.id] ?? AREA_ICON[spec.area]
}

/** The icon a step is drawn with on a workflow's page: its tool's, or its kind's. */
export function stepIcon(step: Pick<WorkflowStep, 'kind' | 'ref'>): LucideIcon {
  const spec = stepTool(step)
  if (spec) return toolIcon(spec)
  if (isDocument(step)) return FileText
  if (step.kind === 'data') return Table2
  if (step.kind === 'workflow') return WorkflowIcon
  if (step.kind === 'judgment') return Scale
  if (step.kind === 'task') return ClipboardCheck
  return Wrench
}
