import type { Localized, SubjectId } from "../types";

export type Subject = {
  id: SubjectId;
  name: Localized;
  emoji: string;
  color: string;
  bg: string;
};

export const SUBJECTS: Subject[] = [
  {
    id: "math",
    name: { fr: "Mathématiques", ar: "الرياضيات", dar: "Maths" },
    emoji: "📐",
    color: "#2563EB",
    bg: "#EFF6FF",
  },
  {
    id: "pc",
    name: { fr: "Physique-Chimie", ar: "الفيزياء والكيمياء", dar: "Physique-Chimie" },
    emoji: "⚛️",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    id: "svt",
    name: { fr: "SVT", ar: "علوم الحياة والأرض", dar: "SVT" },
    emoji: "🧬",
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    id: "philo",
    name: { fr: "Philosophie", ar: "الفلسفة", dar: "Philo" },
    emoji: "🧠",
    color: "#B45309",
    bg: "#FFFBEB",
  },
  {
    id: "fr",
    name: { fr: "Français", ar: "الفرنسية", dar: "Français" },
    emoji: "🇫🇷",
    color: "#DB2777",
    bg: "#FDF2F8",
  },
  {
    id: "ar",
    name: { fr: "Arabe", ar: "العربية", dar: "3arbiya" },
    emoji: "🕌",
    color: "#0F766E",
    bg: "#F0FDFA",
  },
  {
    id: "en",
    name: { fr: "Anglais", ar: "الإنجليزية", dar: "English" },
    emoji: "🇬🇧",
    color: "#0284C7",
    bg: "#F0F9FF",
  },
];

export function getSubject(id: SubjectId): Subject {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}
