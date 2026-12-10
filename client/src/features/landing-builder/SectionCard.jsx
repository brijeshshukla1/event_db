import { SECTION_TYPES } from '@shared/sectionTypes';
import { Button } from '../../components/Button';
import { FieldControl } from './FieldControl';
import { SECTION_FIELDS } from './sectionFields';

export function SectionCard({ section, isOpen, isFirst, isLast, onToggleOpen, onChange, onMove, onRemove }) {
  const updateData = (name, value) => onChange({ ...section, data: { ...section.data, [name]: value } });

  return (
    <li className={`rounded-lg border bg-white ${section.visible ? 'border-slate-200' : 'border-dashed border-slate-300'}`}>
      <div className="flex items-center gap-2 p-3">
        <button type="button" className="min-w-0 flex-1 text-left" onClick={onToggleOpen} aria-expanded={isOpen}>
          <span className="block truncate font-medium text-slate-900">{SECTION_TYPES[section.type].label}</span>
          <span className="block truncate text-xs text-slate-500">
            {section.visible ? section.data.heading || 'No heading' : 'Hidden'}
          </span>
        </button>
        <div className="flex shrink-0">
          <Button variant="ghost" size="sm" disabled={isFirst} onClick={() => onMove(-1)} aria-label="Move section up">
            Up
          </Button>
          <Button variant="ghost" size="sm" disabled={isLast} onClick={() => onMove(1)} aria-label="Move section down">
            Down
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onChange({ ...section, visible: !section.visible })}>
            {section.visible ? 'Hide' : 'Show'}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-4 border-t border-slate-200 p-3">
          {SECTION_FIELDS[section.type].map((field) => (
            <FieldControl
              key={field.name}
              field={field}
              value={section.data[field.name]}
              onChange={(value) => updateData(field.name, value)}
              idPrefix={section.id}
            />
          ))}
          <Button variant="ghost" size="sm" className="text-red-600" onClick={onRemove}>
            Remove section
          </Button>
        </div>
      )}
    </li>
  );
}
