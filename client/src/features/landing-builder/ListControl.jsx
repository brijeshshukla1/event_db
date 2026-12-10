import { Button } from '../../components/Button';
import { moveItem } from '../../lib/moveItem';
import { FieldControl } from './FieldControl';

export function ListControl({ field, value, onChange, idPrefix }) {
  const updateAt = (index, changes) =>
    onChange(value.map((item, position) => (position === index ? { ...item, ...changes } : item)));

  return (
    <div className="space-y-3">
      <p className="text-[13px] font-medium">{field.label}</p>
      {value.map((item, index) => (
        <div key={index} className="space-y-3 rounded-[3px] border border-line bg-card/50 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">
              {field.itemLabel} {index + 1}
            </span>
            <div className="flex">
              <Button variant="ghost" size="sm" disabled={index === 0} onClick={() => onChange(moveItem(value, index, -1))}>
                Up
              </Button>
              <Button variant="ghost" size="sm" disabled={index === value.length - 1} onClick={() => onChange(moveItem(value, index, 1))}>
                Down
              </Button>
              <Button variant="ghost" size="sm" className="text-ember-deep" onClick={() => onChange(value.filter((_, position) => position !== index))}>
                Remove
              </Button>
            </div>
          </div>
          {field.itemFields.map((itemField) => (
            <FieldControl
              key={itemField.name}
              field={itemField}
              value={item[itemField.name]}
              onChange={(fieldValue) => updateAt(index, { [itemField.name]: fieldValue })}
              idPrefix={`${idPrefix}-${index}`}
            />
          ))}
        </div>
      ))}
      <Button variant="secondary" size="sm" onClick={() => onChange([...value, { ...field.newItem }])}>
        Add {field.itemLabel}
      </Button>
    </div>
  );
}
