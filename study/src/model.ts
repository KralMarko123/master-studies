import { parseScript } from "./script.mjs";

export type Lang = "en" | "mk";
export type Localized = Record<Lang, string>;
export type Section = {
  id: string;
  pages: string;
  title: Localized;
  body: Localized;
};
export type Concept = { id: string; term: Localized; definition: Localized };
export type Resource = {
  section: string;
  url: string;
  language: string;
  title: Localized;
  description: Localized;
};
export type Question = {
  id: string;
  section: string;
  pages: string;
  origin: "authored" | "source";
  prompt: Localized;
  options?: Localized[];
  correct?: number;
  answer: Localized;
};
export type Lesson = {
  id: string;
  title: Localized;
  description: Localized;
  source: string;
  pages: number;
  sections: Section[];
  concepts: Concept[];
  resources: Resource[];
  questions: Question[];
};
export type Subject = {
  id: string;
  title: Localized;
  overview: Localized;
  lessons: Lesson[];
};

type LessonFile = Omit<Lesson, "sections"> & {
  sections: Pick<Section, "id" | "pages">[];
};
type SubjectFile = Omit<Subject, "lessons"> & { lessonOrder?: string[] };
const subjectFiles = import.meta.glob<SubjectFile>(
  "../content/*/subject.json",
  { eager: true, import: "default" },
);
const lessonFiles = import.meta.glob<LessonFile>("../content/*/*/lesson.json", {
  eager: true,
  import: "default",
});
const scripts = import.meta.glob<string>("../content/*/*/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

function loadLesson(path: string, lesson: LessonFile): Lesson {
  const directory = path.slice(0, -"lesson.json".length);
  const en = parseScript(scripts[directory + "en.md"]);
  const mk = parseScript(scripts[directory + "mk.md"]);
  // The build check guarantees the same IDs and order in all three files.
  const sections = lesson.sections.map((section, index) => ({
    ...section,
    title: { en: en[index].title, mk: mk[index].title },
    body: { en: en[index].body, mk: mk[index].body },
  }));
  return { ...lesson, sections };
}

export const subjects: Subject[] = Object.entries(subjectFiles).map(
  ([path, { lessonOrder = [], ...subject }]) => {
    const directory = path.slice(0, -"subject.json".length);
    const positions = new Map(lessonOrder.map((id, index) => [id, index]));
    const lessons = Object.entries(lessonFiles)
      .filter(([lessonPath]) => lessonPath.startsWith(directory))
      .map(([lessonPath, lesson]) => loadLesson(lessonPath, lesson))
      .sort((a, b) =>
        (positions.get(a.id) ?? lessonOrder.length) - (positions.get(b.id) ?? lessonOrder.length)
        || a.source.localeCompare(b.source, "en", { numeric: true }),
      );
    return { ...subject, lessons };
  },
);
