import { DatePicker } from '../../components/DatePicker';
import { TimePicker } from '../../components/TimePicker';
import { kolkataToday } from '../../lib/datetime';

// One "YYYY-MM-DDTHH:mm" form value (IST) edited as a date picker plus a time picker.
// Whichever half is picked first gets a sensible partner so the value is always complete.
export function DateTimeField({ id, label, value, onChange, error, disablePast }) {
  const day = value.slice(0, 10);
  const time = value.slice(11, 16);

  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-2 text-[13px] font-medium">{label}</legend>
      <div className="grid grid-cols-[3fr_2fr] gap-2">
        <DatePicker
          id={`${id}-date`}
          aria-label={`${label} date`}
          value={day}
          onChange={(nextDay) => onChange(`${nextDay}T${time || '10:00'}`)}
          isInvalid={Boolean(error)}
          disablePast={disablePast}
        />
        <TimePicker
          id={`${id}-time`}
          aria-label={`${label} time`}
          value={time}
          onChange={(nextTime) => onChange(`${day || kolkataToday()}T${nextTime}`)}
          isInvalid={Boolean(error)}
        />
      </div>
      {error && <p className="text-[13px] text-ember-deep">{error}</p>}
    </fieldset>
  );
}
