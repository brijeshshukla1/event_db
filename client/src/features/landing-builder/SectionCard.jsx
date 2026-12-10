import { SECTION_TYPES } from '@shared/sectionTypes';
import { Button } from '../../components/Button';
import { FieldControl } from './FieldControl';
import { isSectionEmpty } from './sectionContent';
import { SECTION_FIELDS } from './sectionFields';

const iconButtonClassName = 'flex h-8 w-7 items-center justify-center rounded-[3px] hover:bg-card disabled:text-line disabled:hover:bg-transparent';

function Icon({ children }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      {children}
    </svg>
  );
}

function sectionNote(section) {
  if (!section.visible) return { text: 'Hidden', className: 'text-muted' };
  if (isSectionEmpty(section)) return { text: 'Empty', className: 'text-ember-deep' };
  return { text: section.data.heading || 'No heading', className: 'text-muted' };
}

export function SectionCard({ section, isOpen, isFirst, isLast, onToggleOpen, onChange, onMove, onRemove }) {
  const updateData = (name, value) => onChange({ ...section, data: { ...section.data, [name]: value } });
  const label = SECTION_TYPES[section.type].label;
  const note = sectionNote(section);

  return (
    <li className={`rounded-[3px] border ${section.visible ? 'border-line bg-field' : 'border-card'}`}>
      <div className="flex items-center gap-0.5 py-1.5 pl-3 pr-1">
        <button type="button" onClick={onToggleOpen} aria-expanded={isOpen} className="flex min-w-0 flex-1 flex-col text-left">
          <span className={`truncate text-[13.5px] font-medium ${section.visible ? '' : 'text-muted'}`}>{label}</span>
          <span className={`truncate text-[11.5px] ${note.className}`}>{note.text}</span>
        </button>
        <button
          type="button"
          aria-label={section.visible ? `Hide ${label}` : `Show ${label}`}
          onClick={() => onChange({ ...section, visible: !section.visible })}
          className={iconButtonClassName}
        >
          <Icon>
            <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
            <circle cx="8" cy="8" r="2" />
            {!section.visible && <path d="M2.5 2.5l11 11" />}
          </Icon>
        </button>
        <button type="button" aria-label={`Move ${label} up`} disabled={isFirst} onClick={() => onMove(-1)} className={iconButtonClassName}>
          <Icon>
            <path d="M4 10l4-4 4 4" />
          </Icon>
        </button>
        <button type="button" aria-label={`Move ${label} down`} disabled={isLast} onClick={() => onMove(1)} className={iconButtonClassName}>
          <Icon>
            <path d="M4 6l4 4 4-4" />
          </Icon>
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-4 border-t border-line p-3">
          {SECTION_FIELDS[section.type].map((field) => (
            <FieldControl
              key={field.name}
              field={field}
              value={section.data[field.name]}
              onChange={(value) => updateData(field.name, value)}
              idPrefix={section.id}
            />
          ))}
          <Button variant="ghost" size="sm" className="self-start text-ember-deep" onClick={onRemove}>
            Remove section
          </Button>
        </div>
      )}
    </li>
  );
}
