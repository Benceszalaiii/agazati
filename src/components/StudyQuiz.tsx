"use client";

import { IconArrowRight, IconChecklist } from "@tabler/icons-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { quizQuestions } from "@/lib/study-quiz";

type QuizProgress = {
  questionIndex: number;
  selected: number | null;
  answers: number[];
};

const storageKey = "agazati:study-quiz:v1";
const initialProgress: QuizProgress = { questionIndex: 0, selected: null, answers: [] };

function isValidChoice(choice: unknown, questionIndex: number): choice is number {
  const question = quizQuestions[questionIndex];
  return !!question && typeof choice === "number" && Number.isInteger(choice)
    && choice >= 0 && choice < question.choices.length;
}

function readProgress(): QuizProgress {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === null) return initialProgress;

    const progress: Partial<QuizProgress> | null = JSON.parse(saved);
    const { questionIndex, selected, answers } = progress ?? {};
    if (
      typeof questionIndex === "number" && Number.isInteger(questionIndex)
      && questionIndex >= 0 && questionIndex <= quizQuestions.length
      && (selected === null || isValidChoice(selected, questionIndex))
      && Array.isArray(answers)
      && answers.length <= quizQuestions.length
      && (answers.length === questionIndex || answers.length === questionIndex + 1)
      && answers.every(isValidChoice)
    ) {
      return { questionIndex, selected, answers };
    }
  } catch {
    // The quiz still works when saved progress is unreadable or storage is disabled.
  }

  return initialProgress;
}

// Render the quiz session only once browser storage can be read.
const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function StudyQuiz() {
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);

  return (
    <section className="study-quiz" aria-label="Feleletválasztós kérdések">
      {hydrated ? <QuizSession /> : <p>A teszt betöltése…</p>}
    </section>
  );
}

function QuizSession() {
  const progressId = useId();
  const headingRef = useRef<HTMLElement>(null);
  const moveFocus = useRef(false);
  const [{ questionIndex, selected, answers }, setProgress] = useState(readProgress);
  const question = quizQuestions[questionIndex];
  const submittedAnswer = answers[questionIndex];
  const checked = submittedAnswer !== undefined;
  const total = quizQuestions.length;

  useEffect(() => {
    if (moveFocus.current) {
      headingRef.current?.focus();
      moveFocus.current = false;
    }
  }, [questionIndex]);

  function registerHeading(element: HTMLElement | null) {
    headingRef.current = element;
  }

  function saveProgress(progress: QuizProgress) {
    setProgress(progress);

    try {
      if (progress === initialProgress) {
        window.localStorage.removeItem(storageKey);
      } else {
        window.localStorage.setItem(storageKey, JSON.stringify(progress));
      }
    } catch {
      // Keep the current attempt playable even if the browser blocks storage writes.
    }
  }

  function submitAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checked) {
      moveFocus.current = true;
      saveProgress({ questionIndex: questionIndex + 1, selected: null, answers });
    } else if (selected !== null) {
      saveProgress({ questionIndex, selected: null, answers: [...answers, selected] });
    }
  }

  function restartQuiz() {
    moveFocus.current = true;
    saveProgress(initialProgress);
  }

  const score = answers.filter((answer, index) => answer === quizQuestions[index].correctIndex).length;

  return question ? (
    <form onSubmit={submitAnswer}>
      <div className="study-quiz-header" id={progressId}>
        <p className="study-quiz-topic"><IconChecklist size={20} aria-hidden="true" /> {question.topic}</p>
        <p>{questionIndex + 1}. kérdés / {total}</p>
      </div>
      <fieldset className="study-quiz-question" disabled={checked}>
        <legend tabIndex={-1} ref={registerHeading} aria-describedby={progressId}>
          {question.context && <><code>{question.context}</code>{" "}</>}
          {question.prompt}
        </legend>
        <div className="study-quiz-choices">
          {question.choices.map((choice, index) => {
            const correct = checked && question.correctIndex === index;
            const incorrect = checked && submittedAnswer === index && !correct;
            return (
              <label key={choice} className="study-quiz-choice" data-result={correct ? "correct" : incorrect ? "incorrect" : undefined}>
                <input
                  type="radio"
                  name="quiz-answer"
                  value={index}
                  checked={(submittedAnswer ?? selected) === index}
                  onChange={() => saveProgress({ questionIndex, selected: index, answers })}
                  required
                />
                <span>{choice}</span>
                {correct && <span className="study-quiz-answer-label">Helyes</span>}
                {incorrect && <span className="study-quiz-answer-label">Hibás</span>}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="study-quiz-feedback" role="status" aria-atomic="true">
        {checked && (
          <p>
            <strong>{submittedAnswer === question.correctIndex ? "Jó válasz!" : "A helyes választ megjelöltük."}</strong>{" "}
            {question.explanation}
          </p>
        )}
      </div>
      <button className="study-quiz-button" type="submit">
        {checked ? (questionIndex + 1 === total ? "Eredmény megtekintése" : "Következő kérdés") : "Válasz ellenőrzése"}
        <IconArrowRight size={18} aria-hidden="true" />
      </button>
    </form>
  ) : (
    <div className="study-quiz-results">
      <h2 ref={registerHeading} tabIndex={-1}>A teszt eredménye</h2>
      <p><strong>{score} / {total}</strong> helyes válasz</p>
      <button className="study-quiz-button" type="button" onClick={restartQuiz}>Újrakezdés</button>
    </div>
  );
}
