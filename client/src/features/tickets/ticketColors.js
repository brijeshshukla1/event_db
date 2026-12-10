// One colour per ticket category, by position, so the same ticket has the same colour on every screen.
const TICKET_COLORS = ['#1c1a17', '#e04a2b', '#8c7b4f', '#4e6b8c', '#7a4e8c', '#2f6b3a'];

export const ticketColor = (index) => TICKET_COLORS[index % TICKET_COLORS.length];
