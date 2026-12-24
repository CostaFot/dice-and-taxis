/** How loud each harmonic of a held note is, for a few notes of each instrument: `z` is the loudest one, and every step down from there is 1.6 dB. Measured from Frank Wen's FluidR3 recordings, which are free to use (MIT). */
const SPECTRA = {
  recorder: { 66: 'zooddadd4742', 72: 'znoifaca251', 78: 'zpsedcc7', 84: 'zlf874', 90: 'z8a25' },
  flute: { 60: 'zztpnvokgfhadc97765', 66: 'zzwuunfkjgaaa9355423', 72: 'zuvjkfeb4762', 78: 'zwrkhdc9642434', 84: 'zjk9773305', 90: 'zdg6' },
  ocarina: { 60: 'z4q0j4g2b070704', 66: 'z4p0i2e09060502', 72: 'z5k0c090501', 78: 'z5k0c0904', 84: 'z4j0c0701' },
  clarinet: { 50: 'xbx9vazntktotitosori', 56: 'zfqbxnytxvvlsosnkljj', 62: 'yaxszlzsvruolfll5b', 68: 'zgxpzwuvolh651', 74: 'tjzrwphja7', 80: 'uyzqkd4' },
  bassoon: { 36: 'pssvwyzwxsrsostplnjj', 42: 'ppsxzyqokllikjmjjgdf', 48: 'otzyxonpnkmfiddadc54', 54: 'ozyurqjlmkec7a864976', 60: 'xzqskjded57a672301', 66: 'yzsqjid8c7796601' },
  oboe: { 58: 'uqsyzlmihmidf9c97536', 64: 'tuyzxpnlllgdd9a97123', 70: 'swzxplmkigca3024', 76: 'uzxomie6531', 82: 'tzrig94' },
  shawm: { 54: 'nrwvyjzfsnpmjoijhcc3', 60: 'osxwykzcrlokhlfge9a', 66: 'quwzxnwaoklhdibcb661', 72: 'txzxsmikdfd6472', 78: 'uzwnoigg8521' },
  pipes: { 54: 'yvwztypxutnxutotmrjt', 60: 'krwzwolqnlkmjiidf9aa', 66: 'ptyzxomqnkjliggbd787', 72: 'puzzypmrnkjlhfe9a333', 78: 'ptzzwmlnkgffbcca648a' },
  sax: { 46: 'xzwyszwrrsursrsvwssv', 52: 'uzxzsvvtxtrvwvuvsqik', 58: 'yzustvuspttsrllhhfij', 64: 'zzxwyvxrqnklhfhheb8a', 70: 'yxzxxqsmifhc932', 76: 'wxzypopqieb' },
  trumpet: { 54: 'wvyxwzxwutssrnqnlkji', 60: 'wvyxwzxwutssrnpmkiih', 66: 'xyzzyzxwutsrqmokihge', 72: 'wzyxwusqpomkifdca862', 78: 'wzvusnlfhce761' },
  muted: { 54: 'zvttrmpthomqknmjgmso', 60: 'zvttqmptgnlpjmlielrm', 66: 'zwurulrtloimuojomjnm', 72: 'zxsutssrjuoprlgliefi', 78: 'zwwoxvqupphihbg9b7' },
  horn: { 42: 'vyzyzxuusqpnommllllj', 48: 'rzzyxvsroomllkjiijig', 54: 'tzxwuspnkljhgfecbbaa', 60: 'uztpomkjigcbca76424', 66: 'zysqnnjhgeba9543', 72: 'zvrpljgd8764' },
  trombone: { 40: 'kxyuytzyxuurxstvswut', 46: 'ostzwxuvwtvqrptrppml', 52: 'rszwytrurursqnkhigga', 58: 'wzxurpoqljbeb268352', 64: 'vzvwusqlehcc7b35202', 70: 'zvttphie4713' },
  tuba: { 30: 'uzxxyxtspnmmigb72567', 36: 'tzxvwvqnjifd75541003', 42: 'zvuqnkhdd907', 48: 'zvsngb1', 54: 'zxqk802' },
  violin: { 56: 'mztqtmlmlljhmnilfedf', 62: 'zyvqmnqnnnmmkmiffeca', 68: 'zuvqoqqmijfjeccb9777', 74: 'zwsvutqomjkhhgeb9958', 80: 'zwtuumlokihdfached', 86: 'yzxqooijiiig7' },
  viola: { 48: 'htzormljpmiiifikhhhj', 54: 'tzxuqqqroomkollknklf', 60: 'zvuqtqqrppljkjeefdbc', 66: 'zwwxtrsqnnojegfdfdfe', 72: 'zyxyvurrlklijhffgffd' },
  cello: { 36: 'kvzqsvnqnknlicdfkieg', 42: 'xzwrotsojjljgghijghi', 48: 'zyxxyplknmolmlmhohhl', 54: 'ztwtqmnskpkqjkihedcb', 60: 'zvursswqrpmjjejihefe', 66: 'zyrwwwrnjfgffdeedddd' },
  strings: { 42: 'wzwsqopoomljkhjhhghf', 50: 'xzvtsnnlonllkkjffffd', 58: 'zywtqwtvtnmnnolngdgh', 66: 'zxsrrrsplhhfecb84', 74: 'zwwuppkkkefdaca11', 82: 'zyuspokjeb932' },
  harmonica: { 60: 'zvvmqvqrqppgmdpfnijf', 66: 'zvvsrunpnqqrkmkgieca', 72: 'tnzqsltmmiikjcibhcb4', 78: 'vzzosptlmhiifcc5906', 84: 'zsuvxmncg9c44' },
  accordion: { 54: 'yyztxuvuwlkikoopqpqm', 60: 'zxzwzuwvxllmnpoqrpqn', 66: 'zsytssslohloomleffdd', 72: 'yvzvttsmphmoolkghge8', 78: 'yuztsrrknfjmli9hjie' },
  organ: { 36: 'yzwxouiyfm9uad9vak9h', 48: 'zyxxivdukg9vaact8g6e', 60: 'zzxxruhyjiat9efs9d4c', 72: 'yzvwswfqde7q288d04a5', 84: 'xzuwnn8k4411f0b' },
  choir: { 48: 'psxzttsqieddehjnoonn', 54: 'sxzywtlgfilnpopokjhe', 60: 'qzxuidceonnjge86a986', 66: 'xzznijnsooia68c9b269', 72: 'xzihlojb6155440003', 78: 'ztmmid8b75301' },
} as const;

export type SpectrumId = keyof typeof SPECTRA;

export interface Spectrum {
  /** How loud each harmonic is. */
  wave: number[];
  /** What makes it as loud as the others. A browser goes by the tallest bit of a wave, and ears don't. */
  gain: number;
}

const known = new Map<string, Spectrum>();

const read = (code: string): number[] => Array.from({ length: 20 }, (_, i) => (parseInt(code[i] ?? '0', 36) - 35) * 1.6);

/** The same for any note, which is somewhere between the two nearest that were measured. */
export function spectrum(id: SpectrumId, hz: number): Spectrum {
  const midi = Math.round(69 + 12 * Math.log2(hz / 440));
  const key = `${id} ${midi}`;
  const found = known.get(key);
  if (found) return found;
  const notes = Object.entries(SPECTRA[id]).map(([note, code]) => [Number(note), read(code)] as const);
  const above = notes.find(([note]) => note >= midi) ?? (notes[notes.length - 1] as (typeof notes)[number]);
  const below = notes.filter(([note]) => note <= midi).pop() ?? (notes[0] as (typeof notes)[number]);
  const share = above[0] === below[0] ? 0 : (midi - below[0]) / (above[0] - below[0]);
  const wave = below[1].map((db, i) => {
    const level = db * (1 - share) + (above[1][i] ?? -56) * share;
    return level < -50 || hz * (i + 1) > 15000 ? 0 : Number((10 ** (level / 20)).toFixed(4));
  });
  let top = 0;
  for (let i = 0; i < 256; i++) top = Math.max(top, Math.abs(wave.reduce((sum, loud, n) => sum + loud * Math.sin((2 * Math.PI * (n + 1) * i) / 256), 0)));
  const made = { wave, gain: (0.4 * top) / Math.sqrt(wave.reduce((sum, loud) => sum + loud * loud, 0) / 2) };
  known.set(key, made);
  return made;
}

/** The same again, for whatever's made of lots of them. */
export const shapeOf =
  (id: SpectrumId) =>
  (base: number) => {
    const { wave } = spectrum(id, base);
    return (_hz: number, times: number): number => wave[times - 1] ?? 0;
  };
