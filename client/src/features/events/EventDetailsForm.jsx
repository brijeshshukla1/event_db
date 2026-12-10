import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateEvent } from '../../api/events';
import { InlineError } from '../../components/ErrorState';
import { EventBasicsStep } from './EventBasicsStep';
import { EventMediaStep } from './EventMediaStep';
import { EventOrganizerStep } from './EventOrganizerStep';
import { EventScheduleStep } from './EventScheduleStep';
import { EventSectionHeading } from './EventSectionHeading';
import { eventFormSchema, toEventFormValues, toEventPayload } from './eventSchema';

// The create wizard's steps, all on one page. The schedule step brings its own When/Where/Registration headings.
const SECTIONS = [
  { id: 'basics', title: 'Basics', Component: EventBasicsStep, hasHeading: true },
  { id: 'when', title: 'When & where', Component: EventScheduleStep, hasHeading: false },
  { id: 'organizer', title: 'Organizer', Component: EventOrganizerStep, hasHeading: true },
  { id: 'media', title: 'Media', Component: EventMediaStep, hasHeading: true },
];

const barButtonClassName = 'h-11 rounded-[3px] px-4 text-sm font-medium disabled:opacity-40';

export function EventDetailsForm({ event }) {
  const [activeSectionId, setActiveSectionId] = useState('basics');
  const queryClient = useQueryClient();
  const form = useForm({ resolver: zodResolver(eventFormSchema), defaultValues: toEventFormValues(event), mode: 'onTouched' });

  const updateMutation = useMutation({
    mutationFn: (changes) => updateEvent(event.id, changes),
    onSuccess: (updatedEvent) => {
      queryClient.setQueryData(['event', event.id], updatedEvent);
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      // The saved values become the new baseline, so the change counter goes back to zero.
      form.reset(toEventFormValues(updatedEvent));
    },
  });

  const changeCount = Object.keys(form.formState.dirtyFields).length;
  const status = changeCount > 0
    ? `${changeCount} unsaved ${changeCount === 1 ? 'change' : 'changes'}`
    : updateMutation.isSuccess ? 'All changes saved' : 'No changes yet';

  return (
    <FormProvider {...form}>
      <div className="flex flex-wrap items-start gap-10">
        <nav aria-label="Sections" className="flex flex-[0_1_180px] flex-col gap-0.5 pt-1 lg:sticky lg:top-6">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => setActiveSectionId(section.id)}
              className={`flex min-h-10 items-center border-l-2 px-2.5 text-sm ${
                activeSectionId === section.id ? 'border-ember font-medium' : 'border-line text-muted hover:text-ink'
              }`}
            >
              {section.title}
            </a>
          ))}
          <span className="mt-3.5 px-2.5 text-xs leading-normal text-muted">All on one page. Edit any part and save once.</span>
        </nav>

        <form
          onSubmit={form.handleSubmit((values) => updateMutation.mutate(toEventPayload(values)))}
          noValidate
          className="flex min-w-0 flex-[1_1_560px] flex-col gap-10"
        >
          {SECTIONS.map(({ id, title, Component, hasHeading }) => (
            <section key={id} id={id} className="flex scroll-mt-6 flex-col gap-5">
              {hasHeading && <EventSectionHeading>{title}</EventSectionHeading>}
              <Component />
            </section>
          ))}

          <InlineError error={updateMutation.error} />
          <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-3 rounded bg-ink px-5 py-4 text-paper">
            <span className="flex items-center gap-2 text-sm">
              <span className={`h-[7px] w-[7px] rounded-full ${changeCount > 0 ? 'bg-ember' : 'bg-good'}`} />
              {status}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={changeCount === 0}
                onClick={() => form.reset()}
                className={`${barButtonClassName} border border-paper/25 hover:border-paper/60`}
              >
                Discard
              </button>
              <button
                type="submit"
                disabled={changeCount === 0 || updateMutation.isPending}
                className={`${barButtonClassName} bg-paper text-ink hover:bg-paper/90`}
              >
                {updateMutation.isPending ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </FormProvider>
  );
}
