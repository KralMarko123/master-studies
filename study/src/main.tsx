import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  subjects,
  type Subject,
  type Lesson,
  type Lang,
  type Concept,
} from "./model";
import { Art, SubjectArt } from "./Art";
import Practice from "./Practice";
import "./style.css";

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    book: (
      <>
        <path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z" />
        <path d="M12 6v14" />
      </>
    ),
    stack: (
      <>
        <path d="m3 8 9-5 9 5-9 5z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    cards: (
      <>
        <rect x="7" y="6" width="13" height="14" rx="2" />
        <path d="m4 16-1-11 12-2" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    test: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="m8 10 2 2 4-4m-6 8h7" />
      </>
    ),
    link: (
      <>
        <path d="M14 3h7v7m-1-6L10 14m0-9H4v15h15v-6" />
      </>
    ),
    mark: (
      <>
        <path d="M5 19V6l7-3 7 3v13l-7-3z" />
        <path d="M12 3v13" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
const sorted = [...subjects].sort(
  (a, b) => Number(b.id === "web-mobile") - Number(a.id === "web-mobile"),
);
const subjectURL = (s: Subject) => "#/subject/" + s.id;
const lessonURL = (s: Subject, l: Lesson) => subjectURL(s) + "/" + l.id;
function getPref(key: string) {
  try {
    return localStorage.getItem("folio:" + key) || "";
  } catch {
    return "";
  }
}
function savePref(key: string, value: string) {
  try {
    localStorage.setItem("folio:" + key, value);
  } catch {
    /* Private browsing can disable storage. */
  }
}
function route() {
  return location.hash.slice(1).split("/").filter(Boolean);
}
type T = (en: string, mk: string) => string;
function Inline({
  body,
  concepts,
  lang,
}: {
  body: string;
  concepts: Concept[];
  lang: Lang;
}) {
  const [open, setOpen] = useState("");
  return (
    <>
      {body.split(/\n\s*\n/).map((p, i) => (
        <p key={i}>
          {p.split(/(\[\[[^\]]+\]\])/g).map((piece, j) => {
            const m = piece.match(/^\[\[(.+?)\|(.+?)\]\]$/);
            if (!m)
              return piece
                .split(/(\*[^*]+\*)/g)
                .map((part, k) =>
                  part.startsWith("*") && part.endsWith("*") ? (
                    <em key={k}>{part.slice(1, -1)}</em>
                  ) : (
                    part
                  ),
                );
            const concept = concepts.find((x) => x.id === m[1]);
            if (!concept) return m[2];
            const key = i + "-" + j;
            return (
              <span key={key}>
                <button
                  className="term"
                  aria-expanded={open === key}
                  onClick={() => setOpen(open === key ? "" : key)}
                >
                  {m[2]}
                </button>
                {open === key && (
                  <span className="definition">
                    <strong>{concept.term[lang]}</strong>{" "}
                    {concept.definition[lang]}
                  </span>
                )}
              </span>
            );
          })}
        </p>
      ))}
    </>
  );
}
function App() {
  const [path, setPath] = useState(route);
  const [lang, setLang] = useState<Lang>(() => {
    const saved = getPref("language");
    return saved === "mk" || saved === "en"
      ? saved
      : (navigator.languages || [navigator.language])
            .find((x) => /^(mk|en)\b/i.test(x))
            ?.startsWith("mk")
        ? "mk"
        : "en";
  });
  const t: T = (en, mk) => (lang === "en" ? en : mk);
  useEffect(() => {
    const change = () => {
      setPath(route());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const sub = sorted.find((s) => s.id === path[1]),
    lesson = sub?.lessons.find((l) => l.id === path[2]);
  const section =
    lesson?.sections.find((s) => s.id === path[4]) ?? lesson?.sections[0];
  const mode =
    path[3] === "test" ? "test" : path[3] === "cards" ? "cards" : "read";
  const home = !path.length,
    practiceHub = path[0] === "practice";
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      (lesson?.title[lang] ||
        sub?.title[lang] ||
        t("Study library", "Библиотека")) + " · Folio";
  }, [lang, sub, lesson, practiceHub]);
  useEffect(() => {
    if (sub && lesson && section) {
      savePref("recent", sub.id + "/" + lesson.id);
      if (mode === "read")
        savePref("section:" + sub.id + "/" + lesson.id, section.id);
    }
  }, [sub, lesson, section, mode]);
  const recent = getPref("recent").split("/");
  const featuredSub = sorted.find((s) => s.id === recent[0]) || sorted[0];
  const featured =
    featuredSub?.lessons.find((l) => l.id === recent[1]) ||
    featuredSub?.lessons[0];
  const savedURL = (s: Subject, l: Lesson) =>
    lessonURL(s, l) +
    "/read/" +
    (
      l.sections.find(
        (x) => x.id === getPref("section:" + s.id + "/" + l.id),
      ) || l.sections[0]
    ).id;
  const pill = (text: string) => (
    <span className="eyebrow">
      <i />
      {text}
    </span>
  );
  return (
    <>
      <header>
        <div className="bar">
          <a className="brand" href="#/" aria-label="Folio">
            <span className="logo">
              <Icon name="book" size={23} />
            </span>
            Folio<span className="brandDot">.</span>
          </a>
          <span className="vr" />
          <span className="workspace">
            {t("Study workspace", "Работен простор")}
          </span>
          <nav>
            <a aria-current={!practiceHub ? "page" : undefined} href="#/">
              <Icon name="stack" size={16} />
              {t("Library", "Библиотека")}
            </a>
            <a
              aria-current={practiceHub ? "page" : undefined}
              href="#/practice"
            >
              <Icon name="cards" size={16} />
              {t("Practice", "Вежбање")}
            </a>
          </nav>
          <label className="language">
            <Icon name="globe" size={15} />
            <select
              aria-label="English / Македонски"
              value={lang}
              onChange={(e) => {
                const l = e.target.value as Lang;
                setLang(l);
                savePref("language", l);
              }}
            >
              <option value="en">English</option>
              <option value="mk">Македонски</option>
            </select>
            <span>⌄</span>
          </label>
        </div>
      </header>
      <main>
        {home ? (
          <>
            <div className="heading">
              <h1>{t("Study library", "Библиотека за учење")}</h1>
              <p>
                {t(
                  "Your master’s subjects, lesson scripts, and practice tools in one place.",
                  "Предмети, скрипти и вежби за магистерските студии на едно место.",
                )}
              </p>
            </div>
            {featured && (
              <article className="hero">
                <div className="heroCopy">
                  {pill(
                    recent[0]
                      ? t("Continue studying", "Продолжи со учење")
                      : t("Featured lesson", "Избрана лекција"),
                  )}
                  <h2>{featured.title[lang]}</h2>
                  <div className="heroMeta">
                    <Icon name="book" size={16} />
                    {featuredSub.title[lang]}
                  </div>
                  <a className="primary" href={savedURL(featuredSub, featured)}>
                    <Icon name="book" size={17} />
                    {recent[0]
                      ? t("Resume lesson", "Продолжи ја лекцијата")
                      : t("Open lesson", "Отвори лекција")}
                  </a>
                </div>
                <div className="heroArt">
                  <Art kind="book" />
                </div>
              </article>
            )}
            <div className="shelfHead">
              <h2>{t("Your subjects", "Твои предмети")}</h2>
              <span>
                {sorted.length} {t("subjects", "предмети")}
              </span>
            </div>
            <div className="shelf grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {sorted.map((s) => (
                <a className="subjectCard" key={s.id} href={subjectURL(s)}>
                  <div className="cardArt" data-subject={s.id}>
                    <SubjectArt subject={s.id} />
                  </div>
                  <div className="cardText">
                    <span className="cardMeta">{t("Subject", "Предмет")}</span>
                    <h3>{s.title[lang]}</h3>
                    <div className="counts">
                      <span>
                        <Icon name="book" size={15} />
                        {s.lessons.length}{" "}
                        {s.lessons.length === 1
                          ? t("lesson", "лекција")
                          : t("lessons", "лекции")}
                      </span>
                      <span>
                        <Icon name="cards" size={15} />
                        {s.lessons.reduce(
                          (n, l) => n + l.questions.length,
                          0,
                        )}{" "}
                        {t("questions", "прашања")}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </>
        ) : practiceHub ? (
          <>
            <div className="heading">
              <h1>{t("Practice", "Вежбање")}</h1>
              <p>
                {t(
                  "Choose a lesson to test your understanding or review flashcards.",
                  "Избери лекција за тест или повторување со картички.",
                )}
              </p>
            </div>
            {sorted.map((s) => (
              <section key={s.id} className="panel">
                <h2>{s.title[lang]}</h2>
                {s.lessons.map((l) => (
                  <div key={l.id}>
                    <h3>{l.title[lang]}</h3>
                    <div className="actions">
                      <a href={lessonURL(s, l) + "/test"}>
                        {t("Take a test", "Реши тест")}
                      </a>
                      <a href={lessonURL(s, l) + "/cards"}>
                        {t("Flashcards", "Картички")}
                      </a>
                    </div>
                  </div>
                ))}
              </section>
            ))}
          </>
        ) : path[0] === "subject" && sub && (!path[2] || lesson) ? (
          <>
            <div className="crumb">
              <a href="#/">{t("Library", "Библиотека")}</a>
              <span>/</span>
              {lesson ? (
                <a href={subjectURL(sub)}>{sub.title[lang]}</a>
              ) : (
                sub.title[lang]
              )}
            </div>
            {!lesson ? (
              <>
                <div className="heading">
                  <h1>{sub.title[lang]}</h1>
                </div>
                <section className="panel overview">
                  <h2>{t("Subject overview", "Преглед на предметот")}</h2>
                  {sub.overview[lang]
                    .split(/\n+/)
                    .filter(Boolean)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </section>
                <h2>{t("Lessons", "Лекции")}</h2>
                {sub.lessons.map((l) => (
                  <a key={l.id} className="lessonCard" href={savedURL(sub, l)}>
                    <Icon name="book" size={26} />
                    <div>
                      <h3>{l.title[lang]}</h3>
                      <p>{l.description[lang]}</p>
                    </div>
                  </a>
                ))}
              </>
            ) : (
              <>
                <div className="heading">
                  <h1>{lesson.title[lang]}</h1>
                  <p>{lesson.description[lang]}</p>
                </div>
                <div className="tabs">
                  {(["read", "test", "cards"] as const).map((m, i) => (
                    <a
                      key={m}
                      aria-current={m === mode ? "page" : undefined}
                      href={
                        m === "read"
                          ? savedURL(sub, lesson)
                          : lessonURL(sub, lesson) + "/" + m
                      }
                    >
                      <Icon name={["book", "test", "cards"][i]} size={17} />
                      {
                        [
                          t("Lesson script", "Скрипта"),
                          t("Practice test", "Тест"),
                          t("Flashcards", "Картички"),
                        ][i]
                      }
                    </a>
                  ))}
                </div>
                {mode !== "read" ? (
                  <Practice
                    key={sub.id + "/" + lesson.id + "/" + mode}
                    lang={lang}
                    lesson={lesson}
                    mode={mode}
                    storageKey={"folio:practice:" + sub.id + "/" + lesson.id}
                  />
                ) : (
                  section && (
                    <div className="reader">
                      <aside>
                        <h3>{t("In this lesson", "Во оваа лекција")}</h3>
                        {lesson.sections.map((s, i) => (
                          <a
                            key={s.id}
                            aria-current={
                              s.id === section.id ? "page" : undefined
                            }
                            href={lessonURL(sub, lesson) + "/read/" + s.id}
                          >
                            <small>{String(i + 1).padStart(2, "0")}</small>
                            {s.title[lang]}
                          </a>
                        ))}
                      </aside>
                      <article className="paper">
                        <span className="cardMeta">
                          {t("Section", "Дел")}{" "}
                          {lesson.sections.indexOf(section) + 1} /{" "}
                          {lesson.sections.length}
                        </span>
                        <h2>{section.title[lang]}</h2>
                        <Inline
                          key={section.id}
                          body={section.body[lang]}
                          concepts={lesson.concepts}
                          lang={lang}
                        />
                        <div className="source">
                          <Icon name="book" size={15} />
                          {lesson.source} · {lesson.source.endsWith(".pptx") ? t("slides", "слајдови") : t("pp.", "стр.")} {section.pages}
                        </div>
                        {lesson.resources
                          .filter((r) => r.section === section.id)
                          .map((r) => (
                            <a
                              className="resource"
                              key={r.url}
                              href={r.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <div>
                                <strong>
                                  {r.title[lang]} · {r.language.toUpperCase()}
                                </strong>
                                <p>{r.description[lang]}</p>
                              </div>
                              <Icon name="link" size={18} />
                            </a>
                          ))}
                        <div className="actions">
                          <a
                            href={
                              lesson.sections.indexOf(section) <
                              lesson.sections.length - 1
                                ? lessonURL(sub, lesson) +
                                  "/read/" +
                                  lesson.sections[
                                    lesson.sections.indexOf(section) + 1
                                  ].id
                                : lessonURL(sub, lesson) + "/test"
                            }
                          >
                            {lesson.sections.indexOf(section) <
                            lesson.sections.length - 1
                              ? t("Next section", "Следен дел")
                              : t("Take the test", "Реши го тестот")}
                          </a>
                        </div>
                      </article>
                    </div>
                  )
                )}
              </>
            )}
          </>
        ) : (
          <section className="panel">
            <h1>{t("Page unavailable", "Страницата не е достапна")}</h1>
            <a href="#/">{t("Return to library", "Назад во библиотеката")}</a>
          </section>
        )}
      </main>
      <footer>
        <span className="footBrand">
          <Icon name="book" size={16} /> Folio
        </span>
        <span>
          {t("Master’s study library", "Библиотека за магистерски студии")}
        </span>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
