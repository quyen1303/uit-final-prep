import React from 'react';
import { notFound } from 'next/navigation';
import { SUBJECTS, SUBJECT_MAP, isValidSubjectId } from '@/data';
import { SubjectWorkspace } from '@/components/SubjectWorkspace';

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isValidSubjectId(id)) {
    return { title: 'Không tìm thấy môn học | UIT Final Prep' };
  }
  const subject = SUBJECT_MAP[id];
  return {
    title: `${subject.code} — ${subject.name} | UIT Final Prep Hub`,
    description: subject.tagline,
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isValidSubjectId(id)) {
    notFound();
  }
  const subject = SUBJECT_MAP[id];
  return <SubjectWorkspace subject={subject} />;
}
