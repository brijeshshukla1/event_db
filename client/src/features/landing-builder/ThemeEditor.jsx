import { FONT_FAMILIES, TEMPLATES } from '@shared/sectionTypes';
import { Field } from '../../components/Field';
import { Select } from '../../components/Select';

const PRESET_COLORS = ['#4f46e5', '#0891b2', '#059669', '#d97706', '#dc2626', '#db2777', '#0f172a'];

export function ThemeEditor({ landingPage, onChange }) {
  const updateTheme = (changes) => onChange({ ...landingPage, theme: { ...landingPage.theme, ...changes } });

  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4">
      <h3 className="font-semibold text-slate-900">Appearance</h3>
      <Select
        label="Template"
        id="landing-template"
        options={TEMPLATES}
        value={landingPage.template}
        onChange={(changeEvent) => onChange({ ...landingPage, template: changeEvent.target.value })}
      />
      <Field label="Brand color" htmlFor="landing-color">
        <div className="flex flex-wrap items-center gap-2">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={`Use color ${color}`}
              className={`h-8 w-8 rounded-full border-2 ${landingPage.theme.primaryColor === color ? 'border-slate-900' : 'border-white shadow'}`}
              style={{ backgroundColor: color }}
              onClick={() => updateTheme({ primaryColor: color })}
            />
          ))}
          <input
            id="landing-color"
            type="color"
            className="h-8 w-12 cursor-pointer rounded border border-slate-300"
            value={landingPage.theme.primaryColor}
            onChange={(changeEvent) => updateTheme({ primaryColor: changeEvent.target.value })}
          />
        </div>
      </Field>
      <Select
        label="Font"
        id="landing-font"
        options={FONT_FAMILIES}
        value={landingPage.theme.fontFamily}
        onChange={(changeEvent) => updateTheme({ fontFamily: changeEvent.target.value })}
      />
    </div>
  );
}
