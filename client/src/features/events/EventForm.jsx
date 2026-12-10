import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { EventBasicsStep } from './EventBasicsStep';
import { EventMediaStep } from './EventMediaStep';
import { EventOrganizerStep } from './EventOrganizerStep';
import { EventScheduleStep } from './EventScheduleStep';
import { eventFormSchema, toEventPayload } from './eventSchema';

const STEPS = [
  { title: 'Basics', Component: EventBasicsStep, fields: ['name', 'category', 'mode', 'description'] },
  {
    title: 'Date, place & registration',
    Component: EventScheduleStep,
    fields: ['startsAt', 'endsAt', 'venue', 'onlineUrl', 'registrationOpensAt', 'registrationClosesAt', 'maxRegistrations'],
  },
  { title: 'Organizer & contact', Component: EventOrganizerStep, fields: ['organizerName', 'contactEmail', 'contactPhone'] },
  { title: 'Media', Component: EventMediaStep, fields: ['bannerUrl', 'logoUrl', 'galleryUrls', 'promoVideoUrl'] },
];

export function EventForm({ defaultValues, submitLabel, onSubmit, isSubmitting, submitError }) {
  const [stepIndex, setStepIndex] = useState(0);
  const form = useForm({ resolver: zodResolver(eventFormSchema), defaultValues, mode: 'onTouched' });
  const step = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  async function goNext() {
    // Validate only this step's fields so later steps don't show errors before the user reaches them.
    const isStepValid = await form.trigger(step.fields);
    if (isStepValid) setStepIndex(stepIndex + 1);
  }

  // Cross-field rules (venue for offline, date order) only run on the full form, so an error
  // can belong to an earlier step; jump there so the user can see it.
  function showFirstInvalidStep(errors) {
    const invalidStepIndex = STEPS.findIndex((stepItem) => stepItem.fields.some((field) => errors[field]));
    if (invalidStepIndex !== -1) setStepIndex(invalidStepIndex);
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit((values) => onSubmit(toEventPayload(values)), showFirstInvalidStep)} noValidate>
        <ol className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STEPS.map((stepItem, index) => (
            <li key={stepItem.title}>
              <button
                type="button"
                onClick={() => index < stepIndex && setStepIndex(index)}
                className={`w-full border-t-4 pt-2 text-left text-xs font-medium sm:text-sm ${
                  index <= stepIndex ? 'border-indigo-600 text-indigo-700' : 'border-slate-200 text-slate-400'
                }`}
              >
                Step {index + 1}
                <span className="block text-slate-700">{stepItem.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6">
          <step.Component />
        </div>

        <div className="mt-4 space-y-3">
          <InlineError error={submitError} />
          <div className="flex justify-between gap-2">
            <Button variant="secondary" disabled={stepIndex === 0} onClick={() => setStepIndex(stepIndex - 1)}>
              Back
            </Button>
            {isLastStep ? (
              <Button type="submit" isLoading={isSubmitting}>
                {submitLabel}
              </Button>
            ) : (
              <Button onClick={goNext}>Next</Button>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
