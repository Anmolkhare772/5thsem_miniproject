export interface TextDiffResult {
  deleteOp?: { position: number; length: number };
  insertOp?: { position: number; text: string };
}

/**
 * Compute minimal operations required to transform oldText into newText.
 */
export function diffText(oldText: string, newText: string): TextDiffResult {
  if (oldText === newText) return {};

  let prefixLen = 0;
  while (
    prefixLen < oldText.length &&
    prefixLen < newText.length &&
    oldText[prefixLen] === newText[prefixLen]
  ) {
    prefixLen++;
  }

  let suffixLen = 0;
  while (
    suffixLen < oldText.length - prefixLen &&
    suffixLen < newText.length - prefixLen &&
    oldText[oldText.length - 1 - suffixLen] === newText[newText.length - 1 - suffixLen]
  ) {
    suffixLen++;
  }

  const deletedLength = oldText.length - prefixLen - suffixLen;
  const insertedText = newText.slice(prefixLen, newText.length - suffixLen);

  const result: TextDiffResult = {};

  if (deletedLength > 0) {
    result.deleteOp = {
      position: prefixLen,
      length: deletedLength,
    };
  }

  if (insertedText.length > 0) {
    result.insertOp = {
      position: prefixLen,
      text: insertedText,
    };
  }

  return result;
}
