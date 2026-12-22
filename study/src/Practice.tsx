import { useEffect, useState } from "react";
import type { Lang, Lesson } from "./model";

type Props = {
  lesson: Lesson;
  lang: Lang;
  mode: "test" | "cards";
  storageKey: string;
};
type Question = Lesson["questions"][number];
type Answer = number | string;
type TestState = {
  answers: Record<string, Answer>;
  submitted: boolean;
  reviewed: Record<string, boolean>;
};
type CardState = { queue: string[]; revealed: boolean; knownIds: string[] };

const copy = {
  en: {
    test: "Lesson test",
    cards: "Flashcards",
    answered: "answered",
    submit: "Check answers",
    finishAll: "Answer each question to check your work.",
    result: "Test results",
    correct: "Correct",
    incorrect: "Incorrect",
    model: "Model answer",
    written: "Written recall",
    choice: "Multiple choice",
    from: "From the lecture",
    authored: "Practice based on the lecture",
    yourAnswer: "Your answer",
    typeAnswer: "Write your answer…",
    pages: "Lecture pages",
    slides: "Lecture slides",
    restartTest: "Start a new test",
    self: "Compare your response with the model answer.",
    matched: "I covered the key points",
    missed: "Needs review",
    scored: "multiple-choice answers correct",
    assessed: "written answers reviewed",
    reveal: "Reveal answer",
    again: "Review again",
    got: "Got it",
    complete: "Deck complete",
    mastered: "cards learned",
    restartCards: "Practice again",
    none: "There are no practice questions for this lesson yet.",
    answer: "Answer",
  },
  mk: {
    test: "Тест за лекцијата",
    cards: "Картички",
    answered: "одговорени",
    submit: "Провери ги одговорите",
    finishAll: "Одговори на сите прашања за да го провериш тестот.",
    result: "Резултати од тестот",
    correct: "Точно",
    incorrect: "Неточно",
    model: "Пример за одговор",
    written: "Писмен одговор",
    choice: "Повеќекратен избор",
    from: "Од предавањето",
    authored: "Вежба според предавањето",
    yourAnswer: "Твојот одговор",
    typeAnswer: "Напиши го одговорот…",
    pages: "Страници од предавањето",
    slides: "Слајдови од предавањето",
    restartTest: "Започни нов тест",
    self: "Спореди го својот одговор со примерот.",
    matched: "Ги опфатив клучните точки",
    missed: "Треба да повторам",
    scored: "точни одговори со избор",
    assessed: "проверени писмени одговори",
    reveal: "Прикажи го одговорот",
    again: "Повтори",
    got: "Го знам",
    complete: "Сите картички се совладани",
    mastered: "совладани картички",
    restartCards: "Вежбај повторно",
    none: "За оваа лекција сè уште нема прашања за вежбање.",
    answer: "Одговор",
  },
};

function readStored(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function usePracticeState<T>(key: string, restore: (value: unknown) => T) {
  const [state, setState] = useState<T>(() => restore(readStored(key)));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* Practice remains available in memory. */
    }
    window.dispatchEvent(new Event("study-progress"));
  }, [key, state]);
  return [state, setState] as const;
}

function answered(question: Question, value: Answer | undefined) {
  if (question.options)
    return (
      typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 0 &&
      value < question.options.length
    );
  return typeof value === "string" && value.trim().length > 0;
}

function restoreTest(value: unknown, questions: Question[]): TestState {
  const stored = record(value);
  const savedAnswers = record(stored.answers);
  const savedReviews = record(stored.reviewed);
  const answers: Record<string, Answer> = {};
  const reviewed: Record<string, boolean> = {};
  for (const q of questions) {
    const answer = savedAnswers[q.id];
    if (
      (typeof answer === "string" || typeof answer === "number") &&
      answered(q, answer)
    )
      answers[q.id] = answer;
    const review = savedReviews[q.id];
    if (!q.options && typeof review === "boolean") reviewed[q.id] = review;
  }
  const submitted =
    stored.submitted === true &&
    questions.every((q) => answered(q, answers[q.id]));
  return { answers, reviewed: submitted ? reviewed : {}, submitted };
}

function Test({ lesson, lang, storageKey }: Props) {
  const t = copy[lang];
  const questions = lesson.questions;
  const [state, setState] = usePracticeState(storageKey, (saved) =>
    restoreTest(saved, questions),
  );
  const count = questions.filter((q) =>
    answered(q, state.answers[q.id]),
  ).length;
  const choices = questions.filter((q) => q.options);
  const correct = choices.filter(
    (q) => q.correct === state.answers[q.id],
  ).length;
  function changeAnswer(id: string, answer: Answer) {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [id]: answer },
    }));
  }
  const restart = () => setState(restoreTest(null, questions));
  return (
    <section className="practice" aria-label={t.test}>
      <div className="practice-heading">
        <h2>{state.submitted ? t.result : t.test}</h2>
        <span>
          {count} / {questions.length} {t.answered}
        </span>
      </div>
      {state.submitted && (
        <div className="practice-results" role="status">
          {choices.length > 0 && (
            <p>
              <strong>
                {correct} / {choices.length}
              </strong>{" "}
              {t.scored}
            </p>
          )}
          {questions.length > choices.length && (
            <p>
              <strong>
                {Object.keys(state.reviewed).length} /{" "}
                {questions.length - choices.length}
              </strong>{" "}
              {t.assessed}
            </p>
          )}
        </div>
      )}
      {questions.map((q, i) => (
        <article className="practice-question" key={q.id}>
          <div className="practice-meta">
            <span>{q.options ? t.choice : t.written}</span>
            <span>{q.origin === "source" ? t.from : t.authored}</span>
          </div>
          <fieldset>
            <legend>
              {i + 1}. {q.prompt[lang]}
            </legend>
            {q.options ? (
              q.options.map((option, n) => (
                <label
                  key={n}
                  className={
                    "practice-option" +
                    (state.answers[q.id] === n ? " selected" : "")
                  }
                >
                  <input
                    type="radio"
                    name={q.id}
                    disabled={state.submitted}
                    checked={state.answers[q.id] === n}
                    onChange={() => changeAnswer(q.id, n)}
                  />
                  {option[lang]}
                </label>
              ))
            ) : (
              <label className="practice-write">
                {t.yourAnswer}
                <textarea
                  rows={3}
                  readOnly={state.submitted}
                  placeholder={t.typeAnswer}
                  value={state.answers[q.id] ?? ""}
                  onChange={(e) => changeAnswer(q.id, e.currentTarget.value)}
                />
              </label>
            )}
          </fieldset>
          {state.submitted && (
            <div className="practice-feedback">
              <strong>
                {q.options
                  ? state.answers[q.id] === q.correct
                    ? t.correct
                    : t.incorrect
                  : t.model}
              </strong>
              {q.options && (
                <p>
                  {t.answer} · {q.options[q.correct!][lang]}
                </p>
              )}
              <p>{q.answer[lang]}</p>
              <small>
                {lesson.source.endsWith(".pptx") ? t.slides : t.pages} {q.pages}
              </small>
              {!q.options && (
                <div className="practice-self">
                  <p>{t.self}</p>
                  <div className="practice-actions">
                    {[true, false].map((ok) => (
                      <button
                        type="button"
                        key={String(ok)}
                        aria-pressed={state.reviewed[q.id] === ok}
                        onClick={() =>
                          setState((prev) => ({
                            ...prev,
                            reviewed: { ...prev.reviewed, [q.id]: ok },
                          }))
                        }
                      >
                        {ok ? t.matched : t.missed}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </article>
      ))}
      {state.submitted ? (
        <button className="practice-btn" type="button" onClick={restart}>
          {t.restartTest}
        </button>
      ) : (
        <div className="practice-actions">
          <button
            className="practice-btn primary"
            disabled={count !== questions.length}
            type="button"
            onClick={() => setState((prev) => ({ ...prev, submitted: true }))}
          >
            {t.submit}
          </button>
          {count !== questions.length && <small>{t.finishAll}</small>}
        </div>
      )}
    </section>
  );
}

function Cards({ lesson, lang, storageKey }: Props) {
  const t = copy[lang];
  const questions = lesson.questions;
  const ids = questions.map((q) => q.id);
  const [state, setState] = usePracticeState(storageKey, (value): CardState => {
    const stored = record(value);
    // New questions join an existing deck, including one the learner already finished.
    if (!Array.isArray(stored.queue) || !Array.isArray(stored.knownIds))
      return { queue: ids, revealed: false, knownIds: ids };
    const known = new Set(stored.knownIds);
    const queued = stored.queue.filter(
      (id): id is string => typeof id === "string" && ids.includes(id),
    );
    const queue = [
      ...new Set([...queued, ...ids.filter((id) => !known.has(id))]),
    ];
    return {
      queue,
      revealed: stored.revealed === true && queue[0] === stored.queue[0],
      knownIds: ids,
    };
  });
  const current = questions.find((q) => q.id === state.queue[0]);
  function rate(repeat: boolean) {
    setState((prev) => ({
      ...prev,
      revealed: false,
      queue: repeat
        ? [...prev.queue.slice(1), prev.queue[0]]
        : prev.queue.slice(1),
    }));
  }
  return (
    <section className="practice" aria-label={t.cards}>
      <div className="practice-heading">
        <h2>{t.cards}</h2>
        <span>
          {questions.length - state.queue.length} / {questions.length}{" "}
          {t.mastered}
        </span>
      </div>
      <article className="practice-card">
        {current ? (
          <>
            <small>{current.origin === "source" ? t.from : t.authored}</small>
            <h3>{current.prompt[lang]}</h3>
            {current.options && !state.revealed && (
              <ol className="practice-card-options" type="A">
                {current.options.map((o, i) => (
                  <li key={i}>{o[lang]}</li>
                ))}
              </ol>
            )}
            {state.revealed ? (
              <>
                <div className="practice-card-answer">
                  <strong>{t.answer}</strong>
                  {current.options && (
                    <p>{current.options[current.correct!][lang]}</p>
                  )}
                  <p>{current.answer[lang]}</p>
                  <small>
                    {lesson.source.endsWith(".pptx") ? t.slides : t.pages} {current.pages}
                  </small>
                </div>
                <div className="practice-actions">
                  <button type="button" onClick={() => rate(true)}>
                    {t.again}
                  </button>
                  <button
                    type="button"
                    className="primary"
                    onClick={() => rate(false)}
                  >
                    {t.got}
                  </button>
                </div>
              </>
            ) : (
              <button
                className="practice-btn primary"
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, revealed: true }))
                }
              >
                {t.reveal}
              </button>
            )}
          </>
        ) : (
          <>
            <h3>{t.complete}</h3>
            <button
              className="practice-btn primary"
              type="button"
              onClick={() =>
                setState({ queue: ids, revealed: false, knownIds: ids })
              }
            >
              {t.restartCards}
            </button>
          </>
        )}
      </article>
    </section>
  );
}

export function Practice(props: Props) {
  if (!props.lesson.questions.length) return <p>{copy[props.lang].none}</p>;
  const key = props.storageKey + ":" + props.mode;
  const View = props.mode === "test" ? Test : Cards;
  return <View key={key} {...props} storageKey={key} />;
}

export default Practice;
