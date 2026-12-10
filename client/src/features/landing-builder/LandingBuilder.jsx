import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createSection, SECTION_TYPES } from '@shared/sectionTypes';
import { saveLandingPage } from '../../api/events';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { moveItem } from '../../lib/moveItem';
import { EventPage } from '../public-event/EventPage';
import { SectionCard } from './SectionCard';
import { ThemeEditor } from './ThemeEditor';

// Seat numbers the preview shows; the same min(ticket, event) rule the server uses for the public page.
function withSeatsRemaining(ticketCategories, event) {
  const eventSeatsLeft = event.maxRegistrations - event.registeredCount;
  return ticketCategories.map((ticketCategory) => ({
    ...ticketCategory,
    seatsRemaining: Math.min(ticketCategory.quantity - ticketCategory.registeredCount, eventSeatsLeft),
  }));
}

export function LandingBuilder({ event, ticketCategories, formFields }) {
  // Edits stay local (the draft) until Save, so the preview updates on every keystroke without API calls.
  const [landingPage, setLandingPage] = useState(event.landingPage);
  const [openSectionId, setOpenSectionId] = useState(null);
  const [newSectionType, setNewSectionType] = useState('speakers');
  const [isDirty, setIsDirty] = useState(false);
  const [view, setView] = useState('edit');
  const queryClient = useQueryClient();

  const saveMutation = useMutation({
    mutationFn: () => saveLandingPage(event.id, landingPage),
    onSuccess: (savedLandingPage) => {
      queryClient.setQueryData(['event', event.id], { ...event, landingPage: savedLandingPage });
      setIsDirty(false);
    },
  });

  function edit(nextLandingPage) {
    setLandingPage(nextLandingPage);
    setIsDirty(true);
  }

  const setSections = (sections) => edit({ ...landingPage, sections });
  const { sections } = landingPage;

  function addSection() {
    const section = createSection(newSectionType);
    setSections([...sections, section]);
    setOpenSectionId(section.id);
  }

  function removeSection(section) {
    if (!window.confirm(`Remove the ${SECTION_TYPES[section.type].label} section and its content?`)) return;
    setSections(sections.filter((existing) => existing.id !== section.id));
  }

  const editor = (
    <div className="space-y-4">
      <ThemeEditor landingPage={landingPage} onChange={edit} />
      <div className="space-y-2">
        <h3 className="font-semibold text-slate-900">Sections</h3>
        <ol className="space-y-2">
          {sections.map((section, index) => (
            <SectionCard
              key={section.id}
              section={section}
              isOpen={openSectionId === section.id}
              isFirst={index === 0}
              isLast={index === sections.length - 1}
              onToggleOpen={() => setOpenSectionId(openSectionId === section.id ? null : section.id)}
              onChange={(updated) => setSections(sections.map((existing) => (existing.id === section.id ? updated : existing)))}
              onMove={(direction) => setSections(moveItem(sections, index, direction))}
              onRemove={() => removeSection(section)}
            />
          ))}
        </ol>
        <div className="flex gap-2">
          <select
            aria-label="Section type to add"
            className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            value={newSectionType}
            onChange={(changeEvent) => setNewSectionType(changeEvent.target.value)}
          >
            {Object.entries(SECTION_TYPES).map(([type, sectionType]) => (
              <option key={type} value={type}>
                {sectionType.label}
              </option>
            ))}
          </select>
          <Button variant="secondary" onClick={addSection}>
            Add section
          </Button>
        </div>
      </div>
    </div>
  );

  const preview = (
    <div className="overflow-hidden rounded-lg border border-slate-300 shadow-sm">
      <div className="border-b border-slate-200 bg-slate-100 px-3 py-1.5 text-xs text-slate-500">Preview: /event/{event.slug}</div>
      <EventPage
        event={event}
        landingPage={landingPage}
        ticketCategories={withSeatsRemaining(ticketCategories, event)}
        formFields={formFields}
        registrationState="open"
        isPreview
      />
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="sticky top-14 z-30 -mx-4 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-slate-50/95 px-4 py-3 lg:top-0 sm:mx-0 sm:rounded-lg sm:border">
        <Button onClick={() => saveMutation.mutate()} isLoading={saveMutation.isPending} disabled={!isDirty}>
          {isDirty ? 'Save changes' : 'Saved'}
        </Button>
        <div className="flex rounded-md border border-slate-300 bg-white p-0.5 xl:hidden">
          {['edit', 'preview'].map((option) => (
            <button
              key={option}
              type="button"
              className={`rounded px-3 py-1 text-sm capitalize ${view === option ? 'bg-indigo-600 text-white' : 'text-slate-600'}`}
              onClick={() => setView(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <InlineError error={saveMutation.error} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[24rem_1fr]">
        <div className={view === 'edit' ? '' : 'hidden xl:block'}>{editor}</div>
        <div className={view === 'preview' ? '' : 'hidden xl:block'}>{preview}</div>
      </div>
    </div>
  );
}
