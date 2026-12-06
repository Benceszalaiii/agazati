"use client";

import { IconArrowRight, IconChecklist } from "@tabler/icons-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { quizQuestions } from "@/lib/study-quiz";

export function StudyQuiz() {
  const progressId = useId();
  const headingRef = useRef<HTMLElement>(null);
  const moveFocus = useRef(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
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

  function submitAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checked) {
      moveFocus.current = true;
      setQuestionIndex(questionIndex + 1);
      setSelected(null);
    } else if (selected !== null) {
      setAnswers((previous) => previous.length === questionIndex ? [...previous, selected] : previous);
    }
  }

  function restartQuiz() {
    moveFocus.current = true;
    setQuestionIndex(0);
    setSelected(null);
    setAnswers([]);
  }

  const score = answers.filter((answer, index) => answer === quizQuestions[index].correctIndex).length;

  return (
    <section className="study-quiz" aria-label="Feleletválasztós kérdések">
      {question ? (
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
                      checked={selected === index}
                      onChange={() => setSelected(index)}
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
      )}
    </section>
  );
}
