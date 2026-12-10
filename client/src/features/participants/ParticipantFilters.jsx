import { DatePicker } from '../../components/DatePicker';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';

export function ParticipantFilters({ filters, ticketCategories, onChange }) {
  const update = (name) => (value) => onChange({ ...filters, [name]: value });
  const ticketOptions = [
    { value: '', label: 'All tickets' },
    ...ticketCategories.map((ticketCategory) => ({ value: ticketCategory.id, label: ticketCategory.name })),
  ];

  return (
    <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Input
        label="Search"
        id="participant-search"
        type="search"
        placeholder="Name, email or phone"
        value={filters.search}
        onChange={(changeEvent) => update('search')(changeEvent.target.value)}
      />
      <Select label="Ticket" id="participant-ticket" options={ticketOptions} value={filters.ticketCategoryId} onChange={update('ticketCategoryId')} />
      <DatePicker label="Registered from" id="participant-from" placeholder="Any date" isClearable value={filters.from} onChange={update('from')} />
      <DatePicker label="Registered to" id="participant-to" placeholder="Any date" isClearable value={filters.to} onChange={update('to')} />
    </div>
  );
}
