import { SECTION_TYPES } from '@shared/sectionTypes';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { FaqsSection } from './FaqsSection';
import { HeroSection } from './HeroSection';
import { MediaGallery } from './MediaGallery';
import { RegistrationPanel } from './RegistrationPanel';
import { ScheduleSection } from './ScheduleSection';
import { SpeakersSection } from './SpeakersSection';
import { SponsorsSection } from './SponsorsSection';
import { VenueSection } from './VenueSection';

const SECTION_COMPONENTS = {
  hero: HeroSection,
  about: AboutSection,
  schedule: ScheduleSection,
  speakers: SpeakersSection,
  sponsors: SponsorsSection,
  venue: VenueSection,
  faqs: FaqsSection,
  contact: ContactSection,
};

const FONT_CLASSES = { sans: 'font-sans', serif: 'font-serif', mono: 'font-mono' };

// The header always has the event name to fall back on; other sections need something besides a heading.
function hasContent(section) {
  if (section.type === 'hero') return true;
  if ('items' in section.data) return section.data.items.length > 0;
  return Object.entries(section.data).some(([key, value]) => key !== 'heading' && value);
}

// Renders both the public page and the builder preview (decision 9), so what the organizer sees is what visitors get.
export function EventPage({ event, landingPage, ticketCategories, formFields, registrationState, isPreview = false }) {
  const visibleSections = landingPage.sections.filter((section) => section.visible);
  const hasMedia = event.galleryUrls.length > 0 || Boolean(event.promoVideoUrl);

  return (
    <div className={`bg-white ${FONT_CLASSES[landingPage.theme.fontFamily]}`} style={{ '--brand': landingPage.theme.primaryColor }}>
      {visibleSections.map((section, index) => {
        const SectionComponent = SECTION_COMPONENTS[section.type];
        if (!hasContent(section)) {
          if (!isPreview) return null;
          return (
            <div key={section.id} className="mx-auto max-w-5xl px-4 py-6">
              <p className="rounded-lg border-2 border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                {SECTION_TYPES[section.type].label}: add content in the editor. Empty sections are hidden on the public page.
              </p>
            </div>
          );
        }
        return (
          <SectionComponent
            key={section.id}
            data={section.data}
            event={event}
            template={landingPage.template}
            isAlternate={index % 2 === 1}
          />
        );
      })}

      {hasMedia && <MediaGallery galleryUrls={event.galleryUrls} promoVideoUrl={event.promoVideoUrl} />}

      <RegistrationPanel
        event={event}
        ticketCategories={ticketCategories}
        formFields={formFields}
        registrationState={registrationState}
        isPreview={isPreview}
      />

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Organized by {event.organizerName} &middot; {event.contactEmail}
      </footer>
    </div>
  );
}
