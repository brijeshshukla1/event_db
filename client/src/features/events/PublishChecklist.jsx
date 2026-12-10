import { Link } from 'react-router-dom';
import { SECTION_TYPES } from '@shared/sectionTypes';
import { isSectionEmpty } from '../landing-builder/sectionContent';

function buildSteps(event, ticketCategories, formFields) {
  const totalSeats = ticketCategories.reduce((sum, ticketCategory) => sum + ticketCategory.quantity, 0);
  const visibleSections = event.landingPage.sections.filter((section) => section.visible);
  const emptyNames = visibleSections.filter(isSectionEmpty).map((section) => SECTION_TYPES[section.type].label);

  return [
    { label: 'Details', to: 'details', isDone: true, note: 'Date, venue, organizer' },
    {
      label: 'Tickets',
      to: 'tickets',
      isDone: ticketCategories.length > 0,
      note: ticketCategories.length > 0 ? `${ticketCategories.length} categories · ${totalSeats} seats` : 'Needed before you can publish',
    },
    { label: 'Registration form', to: 'form', isDone: true, note: `4 fixed + ${formFields.length} custom questions` },
    {
      label: 'Landing page',
      to: 'landing',
      isDone: emptyNames.length === 0,
      note: emptyNames.length === 0 ? `${visibleSections.length} sections` : `${emptyNames.join(', ')} ${emptyNames.length === 1 ? 'is' : 'are'} empty`,
    },
  ];
}

// Only tickets actually block publishing (the server checks); the landing page step is advice.
function headline(steps) {
  if (!steps[1].isDone) return { text: 'Add a ticket category. Publishing needs at least one.', action: 'Add tickets', to: 'tickets' };
  if (!steps[3].isDone) return { text: 'Almost there. The landing page needs a last look.', action: 'Finish landing page', to: 'landing' };
  return { text: 'Everything is in place. Publish when you are ready.' };
}

export function PublishChecklist({ event, ticketCategories, formFields }) {
  const steps = buildSteps(event, ticketCategories, formFields);
  const doneCount = steps.filter((step) => step.isDone).length;
  const { text, action, to } = headline(steps);

  return (
    <section aria-label="Publish checklist" className="flex flex-col gap-[18px] rounded bg-ink px-6 py-[22px] text-paper">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-ember">
            Before you publish · {doneCount} of {steps.length} done
          </span>
          <span className="font-display text-[26px] leading-tight">{text}</span>
        </div>
        {action && (
          <Link to={to} className="flex h-11 items-center rounded-[3px] bg-paper px-4 text-sm font-medium text-ink hover:bg-paper/90">
            {action} →
          </Link>
        )}
      </div>
      <ol className="grid gap-px overflow-hidden rounded-[3px] border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.label} className={`flex items-start gap-2.5 px-4 py-3.5 ${step.isDone ? 'bg-ink' : 'bg-paper/5'}`}>
            {step.isDone ? (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-good">
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-label="Done">
                  <path d="M3.5 8.2 6.5 11 12.5 5" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
            ) : (
              <span className="h-5 w-5 shrink-0 rounded-full border-[1.5px] border-ember" aria-label="To do" />
            )}
            <span className="flex flex-col gap-0.5">
              <Link to={step.to} className="text-sm font-medium hover:text-ember">
                {step.label}
              </Link>
              <span className={`text-xs ${step.isDone ? 'text-paper/60' : 'text-ember-soft'}`}>{step.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
