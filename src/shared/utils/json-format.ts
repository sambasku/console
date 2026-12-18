export function formatJsonText(raw: string): string {
  return JSON.stringify(JSON.parse(raw) as unknown, null, 2);
}