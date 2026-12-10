import { ImageUpload } from '../../components/ImageUpload';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { ListControl } from './ListControl';
import { StringListControl } from './StringListControl';

// One input for one entry of SECTION_FIELDS; `idPrefix` keeps label/input ids unique across sections.
export function FieldControl({ field, value, onChange, idPrefix }) {
  const id = `${idPrefix}-${field.name}`;

  switch (field.kind) {
    case 'textarea':
      return (
        <Textarea
          id={id}
          label={field.label}
          rows={field.rows ?? 3}
          placeholder={field.placeholder}
          value={value}
          onChange={(changeEvent) => onChange(changeEvent.target.value)}
        />
      );
    case 'image':
      return <ImageUpload label={field.label} hint={field.hint} value={value} onChange={onChange} />;
    case 'stringList':
      return <StringListControl field={field} value={value} onChange={onChange} />;
    case 'list':
      return <ListControl field={field} value={value} onChange={onChange} idPrefix={id} />;
    default:
      return (
        <Input
          id={id}
          label={field.label}
          placeholder={field.placeholder}
          value={value}
          onChange={(changeEvent) => onChange(changeEvent.target.value)}
        />
      );
  }
}
