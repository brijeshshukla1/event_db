function StepMark({ number, isDone, isCurrent }) {
  const base = 'flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium';
  if (isDone) {
    return (
      <span className={`${base} bg-good text-paper`}>
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-label="Done">
          <path d="M3.5 8.2 6.5 11 12.5 5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </span>
    );
  }
  return <span className={`${base} ${isCurrent ? 'bg-ink text-paper' : 'border border-muted text-muted'}`}>{number}</span>;
}

// Only earlier steps are clickable: later ones haven't been validated yet.
export function EventStepper({ steps, stepIndex, onStepClick }) {
  return (
    <ol aria-label="Steps" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {steps.map((step, index) => {
        const isDone = index < stepIndex;
        const isCurrent = index === stepIndex;
        return (
          <li key={step.title}>
            <button
              type="button"
              aria-current={isCurrent ? 'step' : undefined}
              disabled={!isDone}
              onClick={() => onStepClick(index)}
              className={`flex min-h-14 w-full items-center gap-3 border-t-2 pb-3 pt-2.5 text-left ${
                isCurrent ? 'border-ember' : isDone ? 'border-ink' : 'border-line'
              } ${isDone ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <StepMark number={index + 1} isDone={isDone} isCurrent={isCurrent} />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">Step {index + 1}</span>
                <span className={`truncate text-sm ${isCurrent ? 'font-medium' : ''} ${isCurrent || isDone ? 'text-ink' : 'text-muted'}`}>
                  {step.title}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
