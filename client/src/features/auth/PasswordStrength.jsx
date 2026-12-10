const LABELS = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];

// A nudge, not a rule: the only hard requirement (8+ characters) lives in signupSchema.
function rate(password) {
  const checks = [
    { passed: password.length >= 8, tip: 'use at least 8 characters' },
    { passed: password.length >= 12, tip: 'make it 12+ characters' },
    { passed: /\d/.test(password) && /[a-zA-Z]/.test(password), tip: 'mix letters and numbers' },
    { passed: /[^a-zA-Z0-9]/.test(password), tip: 'add a symbol' },
  ];
  const score = password.length < 8 ? 0 : checks.filter((check) => check.passed).length;
  const nextTip = checks.find((check) => !check.passed)?.tip;
  return { score, nextTip };
}

export function PasswordStrength({ password }) {
  if (!password) return null;
  const { score, nextTip } = rate(password);
  const barColor = score >= 3 ? 'bg-good' : score === 2 ? 'bg-amber-500' : 'bg-ember';

  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((level) => (
          <span key={level} className={`h-[3px] w-10 ${level <= score ? barColor : 'bg-line'}`} />
        ))}
      </div>
      <p className="text-[13px] text-muted">
        {LABELS[score]}
        {nextTip && score < 4 && ` · ${nextTip}${score === 3 ? ' to make it strong' : ''}`}
      </p>
    </div>
  );
}
