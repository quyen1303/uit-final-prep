import { SubjectData, SubjectId } from '@/types/course';
import { oopData } from './oop';
import { giaiTichData } from './giaiTich';
import { xstkData } from './xstk';

export const SUBJECTS: SubjectData[] = [oopData, giaiTichData, xstkData];

export const SUBJECT_MAP: Record<SubjectId, SubjectData> = {
  oop: oopData,
  'giai-tich': giaiTichData,
  'xac-suat-thong-ke': xstkData,
};

export function isValidSubjectId(id: string): id is SubjectId {
  return id === 'oop' || id === 'giai-tich' || id === 'xac-suat-thong-ke';
}
