// datetime-local has no timezone. Paisaro explicitly uses India Standard Time.
const IST_OFFSET_MS = 330 * 60_000;
export function toISTInput(value: string | Date): string {
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) ? new Date(date.getTime() + IST_OFFSET_MS).toISOString().slice(0,16) : '';
}
export function fromISTInput(value: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const date = new Date(value + ':00+05:30');
  return Number.isFinite(date.valueOf()) && toISTInput(date) === value ? date.toISOString() : null;
}
export function formatScheduleIST(value: unknown): string {
  if (typeof value !== 'string') return '';
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) ? new Intl.DateTimeFormat('en-IN', {
    timeZone:'Asia/Kolkata', day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true,
  }).format(date) + ' IST' : '';
}
