import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { EventBasicsStep } from './EventBasicsStep';
import { EventMediaStep } from './EventMediaStep';
import { EventOrganizerStep } from './EventOrganizerStep';
import { EventPreviewCard } from './EventPreviewCard';
import { EventScheduleStep } from './EventScheduleStep';
import { EventStepper } from './EventStepper';
import { eventFormSchema, toEventPayload } from './eventSchema';

const STEPS = [
  { title: 'Basics', Component: EventBasicsStep, fields: ['name', 'category', 'mode', 'description'] },
  {
    title: 'When & where',
    Component: EventScheduleStep,
    fields: ['startsAt', 'endsAt', 'venue', 'onlineUrl', 'registrationOpensAt', 'registrationClosesAt', 'maxRegistrations'],
  },
  { title: 'Organizer', Component: EventOrganizerStep, fields: ['organizerName', 'contactEmail', 'contactPhone'] },
  { title: 'Media', Component: EventMediaStep, fields: ['bannerUrl', 'logoUrl', 'galleryUrls', 'promoVideoUrl'] },
];

// The create wizard. Editing an existing event uses EventDetailsForm, which shows these steps on one page.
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
      <div className="flex flex-col gap-7">
        <EventStepper steps={STEPS} stepIndex={stepIndex} onStepClick={setStepIndex} />

        <div className="flex flex-wrap items-start gap-10">
          <form
            onSubmit={form.handleSubmit((values) => onSubmit(toEventPayload(values)), showFirstInvalidStep)}
            noValidate
            className="flex min-w-0 flex-[1.6_1_520px] flex-col gap-7"
          >
            <step.Component isCreating />

            <InlineError error={submitError} />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink pt-5">
              {stepIndex > 0 ? (
                <Button variant="secondary" onClick={() => setStepIndex(stepIndex - 1)}>
                  ← Back
                </Button>
              ) : (
                <Link to="/events" className="text-sm text-muted hover:text-ink">
                  Cancel
                </Link>
              )}
              {isLastStep ? (
                <Button type="submit" isLoading={isSubmitting}>
                  {submitLabel}
                </Button>
              ) : (
                <Button onClick={goNext}>Next: {STEPS[stepIndex + 1].title} →</Button>
              )}
            </div>
          </form>

          <EventPreviewCard />
        </div>
      </div>
    </FormProvider>
  );
}
