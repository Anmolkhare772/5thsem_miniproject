import { clamp } from '../utils/clamp';

/**
 * Calculate line and column numbers (1-indexed) given string content and index position.
 */
export function getLineAndColumn(content: string, position: number): { line: number; column: number } {
  const pos = clamp(position, 0, content.length);
  const textUpToPos = content.slice(0, pos);
  const lines = textUpToPos.split('\n');
  const line = lines.length;
  const column = (lines[lines.length - 1]?.length || 0) + 1;
  return { line, column };
}

/**
 * Generate a new valid random cursor position within document bounds.
 */
export function getRandomCursorPosition(contentLength: number, currentPos: number): number {
  if (contentLength === 0) return 0;
  const delta = Math.floor(Math.random() * 20) - 10;
  return clamp(currentPos + delta, 0, contentLength);
}
