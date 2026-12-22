import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseScript } from "../src/script.mjs";

const languages = ["en", "mk"];
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const contentRoot = fileURLToPath(new URL("../content/", import.meta.url));

function requireValue(condition, message) {
  if (!condition) throw new Error(message);
}

function nonempty(value, label) {
  requireValue(
    typeof value === "string" && value.trim(),
    `Missing text in ${label}`,
  );
}

function translated(value, label) {
  for (const lang of languages) nonempty(value?.[lang], `${label}.${lang}`);
}

function list(value, label) {
  requireValue(
    Array.isArray(value) && value.length > 0,
    `Expected at least one ${label}`,
  );
}

function ids(items, label) {
  list(items, label);
  const found = new Set();
  for (const { id } of items) {
    requireValue(
      typeof id === "string" && slug.test(id),
      `Invalid ${label} ID "${id}"`,
    );
    requireValue(!found.has(id), `Duplicate ${label} ID "${id}"`);
    found.add(id);
  }
  return found;
}

function pages(value, lastPage, label) {
  nonempty(value, label);
  for (const piece of value.split(",")) {
    const match = /^(\d+)(?:\s*[-–—]\s*(\d+))?$/.exec(piece.trim());
    requireValue(match, `Invalid page reference "${value}" in ${label}`);
    const first = Number(match[1]);
    const last = Number(match[2] ?? match[1]);
    requireValue(
      first > 0 && last >= first && last <= lastPage,
      `Page reference "${value}" out of range in ${label}`,
    );
  }
}

function externalUrl(value, label) {
  const url = URL.canParse(value) && new URL(value);
  requireValue(
    url && ["https:", "http:"].includes(url.protocol),
    `Invalid external URL in ${label}`,
  );
}

function validateScript(source, lesson, concepts, lang) {
  const sections = parseScript(source);
  const expected = lesson.sections.map((section) => section.id);
  const actual = sections.map((section) => section.id);
  requireValue(
    expected.join("|") === actual.join("|"),
    `${lang}.md sections must match metadata in order. Found: ${actual.join(", ")}`,
  );
  return sections.map((section) => {
    const label = `${lang}.md section ${section.id}`;
    nonempty(section.body, label);
    const references = new Set();
    const remaining = section.body.replace(
      /\[\[([^|\]]+)\|([^\]]+)\]\]/g,
      (_, id, term) => {
        requireValue(concepts.has(id), `Unknown concept "${id}" in ${label}`);
        nonempty(term, label);
        references.add(id);
        return "";
      },
    );
    requireValue(
      !remaining.includes("[[") && !remaining.includes("]]"),
      `Malformed concept reference in ${label}`,
    );
    return [...references].sort().join("|");
  });
}

export function validateLesson(lesson, scripts, directoryId) {
  requireValue(
    lesson.id === directoryId && slug.test(lesson.id),
    "Lesson ID must match its directory",
  );
  translated(lesson.title, "title");
  translated(lesson.description, "description");
  nonempty(lesson.source, "source");
  requireValue(
    Number.isInteger(lesson.pages) && lesson.pages > 0,
    "Expected a positive source page count",
  );
  const sections = ids(lesson.sections, "section");
  const concepts = ids(lesson.concepts, "concept");
  for (const section of lesson.sections)
    pages(section.pages, lesson.pages, section.id);
  for (const concept of lesson.concepts) {
    translated(concept.term, concept.id + ".term");
    translated(concept.definition, concept.id + ".definition");
  }
  list(lesson.resources, "resource");
  for (const resource of lesson.resources) {
    requireValue(
      sections.has(resource.section),
      `Unknown resource section "${resource.section}"`,
    );
    externalUrl(resource.url, resource.section);
    nonempty(resource.language, "resource.language");
    translated(resource.title, "resource.title");
    translated(resource.description, "resource.description");
  }
  ids(lesson.questions, "question");
  for (const question of lesson.questions) {
    requireValue(
      sections.has(question.section),
      `Unknown section on question ${question.id}`,
    );
    pages(question.pages, lesson.pages, question.id);
    requireValue(
      ["authored", "source"].includes(question.origin),
      `Unknown origin on question ${question.id}`,
    );
    translated(question.prompt, question.id + ".prompt");
    translated(question.answer, question.id + ".answer");
    if (question.options !== undefined) {
      requireValue(
        Array.isArray(question.options) && question.options.length >= 2,
        `Expected answer options for ${question.id}`,
      );
      question.options.forEach((option, index) =>
        translated(option, `${question.id}.option[${index}]`),
      );
      requireValue(
        Number.isInteger(question.correct) &&
          question.correct >= 0 &&
          question.correct < question.options.length,
        `Invalid answer key on ${question.id}`,
      );
    } else {
      requireValue(
        question.correct === undefined,
        `Written question ${question.id} has a choice answer key`,
      );
    }
  }
  requireValue(
    lesson.questions.some((q) => q.options) &&
      lesson.questions.some((q) => !q.options),
    "Include both written and multiple-choice practice",
  );
  const [enRefs, mkRefs] = languages.map((lang) =>
    validateScript(scripts[lang], lesson, concepts, lang),
  );
  requireValue(
    enRefs.every((refs, i) => refs === mkRefs[i]),
    "Linked concepts must match in both languages for each section",
  );
}

async function directories(directory) {
  return (await readdir(directory, { withFileTypes: true })).filter(
    (item) => item.isDirectory() && !item.name.startsWith("."),
  );
}

async function readJson(file) {
  return JSON.parse((await readFile(file, "utf8")).replace(/^\uFEFF/, ""));
}

async function checkContent() {
  const subjects = await directories(contentRoot);
  list(subjects, "subject");
  let total = 0;
  for (const subjectDir of subjects) {
    const subjectPath = path.join(contentRoot, subjectDir.name);
    const subject = await readJson(path.join(subjectPath, "subject.json"));
    requireValue(
      subject.id === subjectDir.name && slug.test(subject.id),
      `Invalid subject ID in ${subjectDir.name}`,
    );
    translated(subject.title, subject.id + ".title");
    translated(subject.overview, subject.id + ".overview");
    const lessons = await directories(subjectPath);
    list(lessons, "lesson in " + subject.id);
    if (subject.lessonOrder !== undefined) {
      const order = subject.lessonOrder;
      const available = new Set(lessons.map((lesson) => lesson.name));
      requireValue(
        Array.isArray(order) && new Set(order).size === order.length && order.every((id) => available.has(id)),
        "Lesson order must reference distinct lesson folders in " + subject.id,
      );
    }
    for (const lessonDir of lessons) {
      const lessonPath = path.join(subjectPath, lessonDir.name);
      try {
        const lesson = await readJson(path.join(lessonPath, "lesson.json"));
        const scripts = Object.fromEntries(
          await Promise.all(
            languages.map(async (lang) => [
              lang,
              await readFile(path.join(lessonPath, lang + ".md"), "utf8"),
            ]),
          ),
        );
        validateLesson(lesson, scripts, lessonDir.name);
      } catch (error) {
        throw new Error(`${subject.id}/${lessonDir.name}: ${error.message}`);
      }
      total++;
    }
  }
  console.log(
    `Validated ${subjects.length} subjects and ${total} bilingual lessons.`,
  );
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  checkContent().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
