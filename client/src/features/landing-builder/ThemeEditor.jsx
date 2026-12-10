import { FONT_FAMILIES, TEMPLATES } from '@shared/sectionTypes';
import { controlHeadingClassName } from './controlHeadingClassName';

const SWATCHES = [
  { name: 'Vermilion', color: '#e04a2b' },
  { name: 'Ink', color: '#1c1a17' },
  { name: 'Forest', color: '#2f6b3a' },
  { name: 'Cobalt', color: '#2d5bd7' },
  { name: 'Plum', color: '#7a3e7a' },
  { name: 'Ochre', color: '#b07a12' },
];

const FONT_SAMPLES = { sans: 'font-ui', serif: 'font-display', mono: 'font-mono' };


// TEMPLATES labels read "Classic (banner image header)": the name before the bracket, the hint inside it.
function splitTemplateLabel(label) {
  const [name, hint = ''] = label.split(' (');
  return { name, hint: hint.replace(')', '') };
}

export function ThemeEditor({ landingPage, onChange }) {
  const { theme } = landingPage;
  const updateTheme = (changes) => onChange({ ...landingPage, theme: { ...theme, ...changes } });

  return (
    <>
      <section className="flex flex-col gap-2.5">
        <h2 className={controlHeadingClassName}>Template</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {Object.entries(TEMPLATES).map(([template, label]) => {
            const { name, hint } = splitTemplateLabel(label);
            const isSelected = landingPage.template === template;
            return (
              <button
                key={template}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange({ ...landingPage, template })}
                className={`flex flex-col gap-2 rounded p-2 text-left ${isSelected ? 'border-[1.5px] border-ink bg-field' : 'border border-line hover:border-ink'}`}
              >
                <span
                  className={`flex h-14 items-end rounded-[3px] p-2 font-display text-2xl leading-none ${template === 'classic' ? 'bg-ink text-paper' : 'justify-center border border-line bg-paper'}`}
                >
                  Aa
                </span>
                <span className="text-[13px] font-medium">{name}</span>
                <span className="text-[11px] leading-tight text-muted">{hint}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-2.5">
        <h2 className={controlHeadingClassName}>Brand colour</h2>
        <div className="flex flex-wrap items-center gap-2.5">
          {SWATCHES.map((swatch) => {
            const isSelected = theme.primaryColor.toLowerCase() === swatch.color;
            return (
              <button
                key={swatch.color}
                type="button"
                aria-label={swatch.name}
                aria-pressed={isSelected}
                onClick={() => updateTheme({ primaryColor: swatch.color })}
                className={`h-9 w-9 rounded-full border-[3px] ${isSelected ? 'border-paper ring-[1.5px] ring-ink' : ''}`}
                style={{ backgroundColor: swatch.color, borderColor: isSelected ? undefined : swatch.color }}
              />
            );
          })}
          <label className="flex h-9 cursor-pointer items-center gap-2 rounded-[3px] border border-line px-2 text-xs text-muted hover:border-ink">
            <input
              type="color"
              aria-label="Custom colour"
              value={theme.primaryColor}
              onChange={(changeEvent) => updateTheme({ primaryColor: changeEvent.target.value })}
              className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
            />
            Custom
          </label>
        </div>
      </section>

      <section className="flex flex-col gap-2.5">
        <h2 className={controlHeadingClassName}>Font</h2>
        <div role="group" aria-label="Font" className="grid grid-cols-3 overflow-hidden rounded-[3px] border border-ink">
          {Object.entries(FONT_FAMILIES).map(([fontFamily, label]) => (
            <button
              key={fontFamily}
              type="button"
              aria-pressed={theme.fontFamily === fontFamily}
              onClick={() => updateTheme({ fontFamily })}
              className={`h-[38px] text-[13px] font-medium ${FONT_SAMPLES[fontFamily]} ${theme.fontFamily === fontFamily ? 'bg-ink text-paper' : 'bg-field hover:bg-card'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
