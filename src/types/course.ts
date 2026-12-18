export type SubjectId = 'oop' | 'giai-tich' | 'xac-suat-thong-ke';

export interface MicroStep {
  stepNumber: string; // e.g., "Bước 1", "Bước 2"
  title: string;
  thoughtProcess: string; // "Nghĩ gì trong đầu lúc này?" (UIT Knowledge style)
  explanation: string; // Detailed step-by-step math/logic explanation (supports LaTeX)
  code?: string; // Annotated C++ code if applicable
  codeLineBreakdown?: {
    snippet: string;
    meaning: string;
  }[];
  casioKeys?: string; // Optional Casio fx-580VN X exact keystrokes
  warning?: string; // Common mistake right at this step
}

export interface FullExamQuestion {
  id: string;
  number: string; // "Câu 1"
  points: string; // "2.0 điểm"
  topicTag: string;
  frequencyBadge: string; // e.g., "100% ra thi"
  statement: string; // Full authentic question text (supports LaTeX)
  statementCode?: string; // e.g., given main() in OOP
  tableData?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  svgDiagram?: 'triangle-xy' | 'parabola-y-x2' | 'shifted-circle';
  readProblemGuide: {
    keywords: string[];
    firstThought: string; // Phong cách UIT Knowledge: nhìn đề nhận dạng trong 5 giây
    bhtPresentationRule: string; // Phong cách BHT CNPM: trình bày sao cho không mất 0.25đ
  };
  steps: MicroStep[];
  finalAnswer: string;
  fullCompleteCode?: string; // Complete copyable C++ file for OOP questions
}

export interface FullExamPaper {
  id: string;
  title: string; // e.g., "Đề số 1 — Chuẩn đề cuối kỳ HK2 2022–2024"
  academicYear: string;
  semesterLabel: string;
  durationMinutes: number;
  openBook: boolean;
  openBookText: string;
  overviewNote: string;
  questions: FullExamQuestion[];
}

export interface ExamPatternRule {
  slot: string;
  title: string;
  points: string;
  frequency: number;
  priority: 'must-have' | 'high-trap' | 'differentiator';
  summary: string;
  recurringVariations: string[];
  uitKnowledgeTip: string;
  bhtTip: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  trapLabel: string;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ResourceLink {
  title: string;
  channel: 'UIT Knowledge' | 'BHT CNPM - UIT' | 'Kho Đề UIT';
  url: string;
  description: string;
}

export interface ExamYearSlot {
  year: string; // e.g., "2024–2025"
  folderKey: string; // e.g., "2024-2025"
  semester: string;
  examId?: string; // matches FullExamPaper.id if solved
  headline: string;
  tags: string[];
  sourceNote: string;
}

export interface SubjectData {
  id: SubjectId;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  uploadFolder: string; // e.g., "de-thi-goc/01-oop-it002"
  accent: {
    badgeBg: string;
    badgeText: string;
    gradient: string;
  };
  examMeta: {
    duration: string;
    openBook: boolean;
    openBookNote: string;
    format: string;
    focusScope: string;
  };
  overallRuleSummary: string;
  oneNightStrategy: {
    targetPass: string;
    targetHigh: string;
    goldenRules: string[];
  };
  yearSlots: ExamYearSlot[];
  exams: FullExamPaper[];
  patterns: ExamPatternRule[];
  quizzes: QuizQuestion[];
  cheatSheetBlocks: {
    title: string;
    items: { label: string; math?: string; code?: string }[];
  }[];
  resources: ResourceLink[];
}

export interface CppForOopTopic {
  id: string;
  number: string;
  title: string;
  whereInOopExam: string;
  coreIdea: string;
  syntaxAnatomy: {
    symbol: string;
    meaning: string;
    whyNeeded: string;
  }[];
  wrongVsRight: {
    wrongTitle: string;
    wrongCode: string;
    wrongWhy: string;
    rightTitle: string;
    rightCode: string;
    rightWhy: string;
  };
  realExamExample: {
    context: string;
    code: string;
    lineByLine: { line: string; explain: string }[];
  };
  channelTip: string;
}
