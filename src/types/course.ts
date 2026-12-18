export type SubjectId = 'it001' | 'it002' | 'ma006' | 'ma005';

export interface ExamQuestionPattern {
  id: string;
  slot: string; // e.g., "Câu 1 (1.5 - 2.5đ)"
  title: string;
  points: string;
  frequency: number; // 0-100%
  priority: 'must-have' | 'high-trap' | 'differentiator';
  description: string;
  subtypes: string[];
  yearlyTrend: string;
  uitKnowledgeTip: string;
  bhtTip: string;
}

export interface PastExamYearRecord {
  year: string; // e.g., "2021-2022"
  semester: string;
  highlights: string[];
  keyTakeaway: string;
}

export interface LessonStep {
  title: string;
  content: string; // supports inline $...$ and block $$...$$ LaTeX
  code?: string;
}

export interface StudyLesson {
  id: string;
  chapter: string;
  title: string;
  examWeight: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Vận dụng cao';
  styleTag: 'UIT Knowledge' | 'BHT CNPM' | 'Kết hợp cả 2 kênh';
  summary: string;
  keyFormulasOrSyntax: {
    label: string;
    math?: string;
    code?: string;
    note?: string;
  }[];
  methodSteps: string[];
  workedExample: {
    problemTitle: string;
    problemStatement: string;
    problemCode?: string;
    steps: LessonStep[];
    finalAnswer: string;
  };
  commonTraps: string[];
  channelInsight: {
    uitKnowledge: string;
    bhtCnpm: string;
  };
}

export interface MockExamQuestion {
  number: string;
  points: string;
  topic: string;
  prompt: string;
  code?: string;
  hint: string;
  solutionSteps: LessonStep[];
  finalAnswer: string;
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

export interface SubjectData {
  id: SubjectId;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  accent: {
    primary: string;
    badgeBg: string;
    badgeText: string;
    border: string;
    gradient: string;
  };
  examMeta: {
    duration: string;
    openBook: boolean;
    openBookNote: string;
    format: string;
    finalWeight: string;
    focusScope: string;
  };
  overallRuleSummary: string;
  oneNightStrategy: {
    targetPass: string;
    targetHigh: string;
    goldenRules: string[];
  };
  examPatterns: ExamQuestionPattern[];
  pastExamHistory: PastExamYearRecord[];
  lessons: StudyLesson[];
  mockExam: {
    title: string;
    subtitle: string;
    durationMinutes: number;
    rules: string;
    questions: MockExamQuestion[];
  };
  quizzes: QuizQuestion[];
  cheatSheetBlocks: {
    title: string;
    items: { label: string; math?: string; code?: string; note?: string }[];
  }[];
  resources: ResourceLink[];
}
