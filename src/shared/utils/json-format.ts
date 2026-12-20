export type JsonSyntaxError = {
  message: string;
  line: number;
  column: number;
};

function lineColumnAt(text: string, position: number): { line: number; column: number } {
  const safe = Math.max(0, Math.min(position, text.length));
  let line = 1;
  let column = 1;
  for (let i = 0; i < safe; i++) {
    if (text[i] === '\n') {
      line++;
      column = 1;
    } else {
      column++;
    }
  }
  return { line, column };
}

function syntaxErrorFromParseError(raw: string, err: unknown): JsonSyntaxError {
  const fallback = 'JSON tidak valid';
  if (!(err instanceof SyntaxError)) {
    return { message: fallback, line: 1, column: 1 };
  }
  let message = err.message || fallback;
  let position: number | undefined;

  const posMatch = message.match(/\bposition\s+(\d+)\b/i);
  if (posMatch) {
    position = Number(posMatch[1]);
  }

  const lineMatch = message.match(/\bline\s+(\d+)\b/i);
  const colMatch = message.match(/\bcolumn\s+(\d+)\b/i);
  if (lineMatch && colMatch) {
    return {
      message: message.replace(/\s+at\s+position\s+\d+\.?$/i, '').trim() || fallback,
      line: Number(lineMatch[1]),
      column: Number(colMatch[1]),
    };
  }

  if (position !== undefined && Number.isFinite(position)) {
    const { line, column } = lineColumnAt(raw, position);
    message = message.replace(/\s+at\s+position\s+\d+\.?$/i, '').trim() || fallback;
    return { line, column, message };
  }

  return { message, line: 1, column: 1 };
}

/** Null = valid (atau hanya whitespace jika `allowEmpty`). */
export function getJsonSyntaxError(
  raw: string,
  options?: { allowEmpty?: boolean },
): JsonSyntaxError | null {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return options?.allowEmpty ? null : { message: 'JSON kosong', line: 1, column: 1 };
  }
  try {
    JSON.parse(trimmed);
    return null;
  } catch (err) {
    return syntaxErrorFromParseError(raw, err);
  }
}

export function formatJsonSyntaxError(err: JsonSyntaxError): string {
  return `Baris ${err.line}, kolom ${err.column}: ${err.message}`;
}

export function formatJsonText(raw: string): string {
  return JSON.stringify(JSON.parse(raw) as unknown, null, 2);
}

/** Untuk `Form.Item` rules `validator`. */
export async function validateJsonCodeField(
  _: unknown,
  value: string | undefined,
): Promise<void> {
  const err = getJsonSyntaxError(value ?? '', { allowEmpty: false });
  if (err) {
    throw new Error(formatJsonSyntaxError(err));
  }
}