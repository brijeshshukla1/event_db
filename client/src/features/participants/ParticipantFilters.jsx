import { Input } from '../../components/Input';
import { Select } from '../../components/Select';

export function ParticipantFilters({ filters, ticketCategories, onChange }) {
  const update = (name) => (changeEvent) => onChange({ ...filters, [name]: changeEvent.target.value });
  const ticketOptions = Object.fromEntries(ticketCategories.map((ticketCategory) => [ticketCategory.id, ticketCategory.name]));

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Input
        label="Search"
        id="participant-search"
        type="search"
        placeholder="Name, email or phone"
        value={filters.search}
        onChange={update('search')}
      />
      <Select
        label="Ticket"
        id="participant-ticket"
        placeholder="All tickets"
        options={ticketOptions}
        value={filters.ticketCategoryId}
        onChange={update('ticketCategoryId')}
      />
      <Input label="Registered from" id="participant-from" type="date" value={filters.from} onChange={update('from')} />
      <Input label="Registered to" id="participant-to" type="date" value={filters.to} onChange={update('to')} />
    </div>
  );
}
