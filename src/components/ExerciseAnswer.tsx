export function ExerciseAnswer({ children }: { children: React.ReactNode }) {
  return (
    <details className="study-answer">
      <summary>Megoldás</summary>
      {children}
    </details>
  );
}
