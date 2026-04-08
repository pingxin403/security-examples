export function safeName(original, now = Date.now) {
  const ext = original.includes('.') ? '.' + original.split('.').pop() : '';
  return `file_${now()}${ext}`;
}

export function isPngMagic(bytes) {
  const sig = [0x89, 0x50, 0x4E, 0x47];
  return sig.every((v, i) => bytes[i] === v);
}
