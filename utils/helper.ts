// "$1,234.56" -> 1234.56, "-$50.00" -> -50
export function parseMoney(text: string): number {
  const value = parseFloat(text.replace(/[$,\s]/g, ''));
  if (Number.isNaN(value)) throw new Error(`Cannot parse money value: "${text}"`);
  return value;
}
