function safeName(original) {
  const ext = original.includes('.') ? '.' + original.split('.').pop() : '';
  return 'file_' + Date.now() + ext;
}

function isPngMagic(bytes) {
  const sig = [0x89, 0x50, 0x4E, 0x47];
  return sig.every((v, i) => bytes[i] === v);
}

const realPng = [0x89, 0x50, 0x4E, 0x47, 0x00];
const fakePng = [0x3C, 0x73, 0x63, 0x72, 0x69];

console.log('safe filename =', safeName('../../avatar.php.png'));
console.log('real png valid =', isPngMagic(realPng));
console.log('fake png valid =', isPngMagic(fakePng));
