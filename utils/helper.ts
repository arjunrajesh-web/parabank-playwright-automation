// "$1,234.56" -> 1234.56, "-$50.00" -> -50
export function parseMoney(text: string): number {
  const value = parseFloat(text.replace(/[$,\s]/g, ''));
  if (Number.isNaN(value)) throw new Error(`Cannot parse money value: "${text}"`);
  return value;
}

export function formatDate(d: Date): string {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${mm}-${dd}-${d.getFullYear()}`;
}

export function daysFromToday(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return formatDate(d);
}
