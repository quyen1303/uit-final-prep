import { SubjectData, SubjectId } from '@/types/course';
import { it001Data } from './it001';
import { it002Data } from './it002';
import { ma006Data } from './ma006';
import { ma005Data } from './ma005';

export const SUBJECTS: SubjectData[] = [it001Data, it002Data, ma006Data, ma005Data];

export const SUBJECT_MAP: Record<SubjectId, SubjectData> = {
  it001: it001Data,
  it002: it002Data,
  ma006: ma006Data,
  ma005: ma005Data,
};

export function isValidSubjectId(id: string): id is SubjectId {
  return id === 'it001' || id === 'it002' || id === 'ma006' || id === 'ma005';
}
