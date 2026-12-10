import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createSection, SECTION_TYPES } from '@shared/sectionTypes';
import { saveLandingPage } from '../../api/events';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { moveItem } from '../../lib/moveItem';
import { controlHeadingClassName } from './controlHeadingClassName';
import { LandingPreview } from './LandingPreview';
import { SectionCard } from './SectionCard';
import { ThemeEditor } from './ThemeEditor';

export function LandingBuilder({ event, ticketCategories, formFields }) {
  // Edits stay local (the draft) until Save, so the preview updates on every keystroke without API calls.
  const [landingPage, setLandingPage] = useState(event.landingPage);
  const [openSectionId, setOpenSectionId] = useState(null);
  const [newSectionType, setNewSectionType] = useState('speakers');
  const [isDirty, setIsDirty] = useState(false);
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

  return (
    <div className="flex flex-wrap items-start gap-7">
      <div className="flex min-w-[260px] flex-[0_1_320px] flex-col gap-6">
        <ThemeEditor landingPage={landingPage} onChange={edit} />

        <section className="flex flex-col gap-2.5">
          <h2 className={`${controlHeadingClassName} flex justify-between`}>
            Sections <span className="font-ui normal-case tracking-normal text-muted">top to bottom</span>
          </h2>
          <ol className="flex flex-col gap-1.5">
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
            <div className="min-w-0 flex-1">
              <Select
                aria-label="Section type to add"
                size="sm"
                options={Object.entries(SECTION_TYPES).map(([type, sectionType]) => ({ value: type, label: sectionType.label }))}
                value={newSectionType}
                onChange={setNewSectionType}
              />
            </div>
            <Button variant="secondary" className="h-10" onClick={addSection}>
              Add section
            </Button>
          </div>
          <span className="text-xs leading-normal text-muted">Click a section to edit its content. Hidden sections are left off the public page.</span>
        </section>
      </div>

      <LandingPreview
        event={event}
        landingPage={landingPage}
        ticketCategories={ticketCategories}
        formFields={formFields}
        isDirty={isDirty}
        onSave={() => saveMutation.mutate()}
        isSaving={saveMutation.isPending}
        saveError={saveMutation.error}
      />
    </div>
  );
}
