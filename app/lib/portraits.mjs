// A portrait as a town file says it (towns/README.md, "Portraits"), drawn as the picture a Portraits row holds.
//
// A town file is one file with nothing beside it, so a picture is not a link to somewhere: it is a short description
// (an emoji, a few lines of typewriter characters, the parts of a face, a kind of building, or the town's own drawing)
// and this module draws it as an SVG, held in the row as a data URI. The description rides inside the drawing
// (<metadata>), so the town goes out again with the description it came in with (portraitSpec), never a blob.
// A picture that IS a link ({ url }) stays one: that is how a town of somebody else's pictures is carried, and such a
// town is never one of this project's own.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MARK = 'effortless-town-portrait';

// A number from a word, so a face with nothing said about it is the same face every time and differs from its neighbour's.
function seedOf(text) { let h = 2166136261; for (const c of String(text)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const pick = (list, seed, salt) => list[(seed + salt * 2654435761) % list.length >>> 0 % list.length] ?? list[0];
const SKINS = ['#f6d3b3', '#e9b98f', '#c98d62', '#a56b43', '#7b4a2b', '#f2c7a5'];
const HAIRS = ['#2b1d14', '#5a3a22', '#8a5a2b', '#c9953c', '#d8552b', '#1b1b1f'];
const SHIRTS = ['#3b6fb6', '#b6423b', '#3b9b6f', '#8a5bb6', '#c98a2b', '#2f8f9b', '#b65b8a'];
const GROUNDS = ['#dbe9f6', '#f6e7db', '#e2f1df', '#efe2f4', '#f6f0d2', '#dff0ee'];
const HAIR_STYLES = ['short', 'long', 'bun', 'curly', 'braids', 'spiky', 'bald', 'cap'];
const AGES = ['child', 'adult', 'elder'];
const EARS = ['donkey', 'dog', 'cat', 'rooster'];
const BUILDINGS = ['school', 'hall', 'plain'];

function face(spec, seedText) {
  const seed = seedOf(seedText);
  const age = spec.age ?? 'adult';
  if (!AGES.includes(age)) throw new Error(`A face's age is ${AGES.join(', ')}, not ${JSON.stringify(age)}`);
  const hair = spec.hair ?? pick(HAIR_STYLES.slice(0, 6), seed, 1);
  if (!HAIR_STYLES.includes(hair)) throw new Error(`A face's hair is ${HAIR_STYLES.join(', ')}, not ${JSON.stringify(hair)}`);
  if (spec.ears != null && !EARS.includes(spec.ears)) throw new Error(`A face's ears are ${EARS.join(', ')}, not ${JSON.stringify(spec.ears)}`);
  const skin = spec.skin ?? pick(SKINS, seed, 2), shirt = spec.shirt ?? pick(SHIRTS, seed, 3), ground = spec.background ?? pick(GROUNDS, seed, 4);
  const hairColor = spec.hairColor ?? (age === 'elder' ? '#c9c9cf' : pick(HAIRS, seed, 5));
  const cy = age === 'child' ? 31 : 29, r = age === 'child' ? 17 : 16.5, eye = age === 'child' ? 2.4 : 2;
  const p = [];
  p.push(`<rect width="64" height="64" fill="${esc(ground)}"/>`);
  // the costume hood's ears go behind the head
  if (spec.ears === 'donkey') p.push(`<path d="M19 18 L13 -2 L25 12 Z M45 18 L51 -2 L39 12 Z" fill="#8f8a86"/><path d="M19 15 L15.5 3 L22.5 12 Z M45 15 L48.5 3 L41.5 12 Z" fill="#e9c9c2"/>`);
  if (spec.ears === 'cat') p.push(`<path d="M17 20 L16 4 L29 13 Z M47 20 L48 4 L35 13 Z" fill="#3a3a40"/><path d="M19 17 L18.5 8 L26 13 Z M45 17 L45.5 8 L38 13 Z" fill="#f2a9b5"/>`);
  if (spec.ears === 'rooster') p.push(`<path d="M24 14 Q24 2 29 9 Q32 -1 35 9 Q40 2 40 14 Z" fill="#d83a2b"/>`);
  if (hair === 'long' || hair === 'braids') p.push(`<path d="M${32 - r - 2} ${cy - 2} Q${32 - r - 4} ${cy + 22} ${32 - r + 3} ${cy + 26} L${32 + r - 3} ${cy + 26} Q${32 + r + 4} ${cy + 22} ${32 + r + 2} ${cy - 2} Z" fill="${esc(hairColor)}"/>`);
  if (hair === 'bun') p.push(`<circle cx="32" cy="${cy - r - 2}" r="6" fill="${esc(hairColor)}"/>`);
  // shoulders and neck
  p.push(`<path d="M6 64 Q8 ${cy + r + 5} 26 ${cy + r + 2} L38 ${cy + r + 2} Q56 ${cy + r + 5} 58 64 Z" fill="${esc(shirt)}"/>`);
  p.push(`<rect x="27.5" y="${cy + r - 5}" width="9" height="9" rx="3" fill="${esc(skin)}"/>`);
  // the head and its ears
  p.push(`<circle cx="${32 - r}" cy="${cy + 1}" r="3" fill="${esc(skin)}"/><circle cx="${32 + r}" cy="${cy + 1}" r="3" fill="${esc(skin)}"/>`);
  p.push(`<circle cx="32" cy="${cy}" r="${r}" fill="${esc(skin)}"/>`);
  if (spec.ears === 'dog') p.push(`<path d="M${32 - r + 1} ${cy - 12} Q${32 - r - 9} ${cy - 10} ${32 - r - 5} ${cy + 10} Q${32 - r + 1} ${cy + 6} ${32 - r + 3} ${cy - 6} Z M${32 + r - 1} ${cy - 12} Q${32 + r + 9} ${cy - 10} ${32 + r + 5} ${cy + 10} Q${32 + r - 1} ${cy + 6} ${32 + r - 3} ${cy - 6} Z" fill="#8a5a2b"/>`);
  // hair over the forehead
  const top = cy - r;
  if (hair === 'short' || hair === 'bun' || hair === 'long' || hair === 'braids') p.push(`<path d="M${32 - r} ${cy - 3} Q${32 - r} ${top - 3} 32 ${top - 2} Q${32 + r} ${top - 3} ${32 + r} ${cy - 3} Q${32 + r - 4} ${top + 6} 32 ${top + 6} Q${32 - r + 4} ${top + 6} ${32 - r} ${cy - 3} Z" fill="${esc(hairColor)}"/>`);
  if (hair === 'curly') p.push([-12, -6, 0, 6, 12].map((dx, i) => `<circle cx="${32 + dx}" cy="${top + 3 + (i % 2 ? -1 : 1)}" r="6.5" fill="${esc(hairColor)}"/>`).join('') + `<circle cx="${32 - r + 1}" cy="${cy - 5}" r="5" fill="${esc(hairColor)}"/><circle cx="${32 + r - 1}" cy="${cy - 5}" r="5" fill="${esc(hairColor)}"/>`);
  if (hair === 'spiky') p.push(`<path d="M${32 - r} ${cy - 4} L${32 - r + 2} ${top - 6} L${32 - 8} ${top + 3} L${32 - 5} ${top - 8} L32 ${top + 2} L${32 + 5} ${top - 8} L${32 + 8} ${top + 3} L${32 + r - 2} ${top - 6} L${32 + r} ${cy - 4} Q32 ${top + 9} ${32 - r} ${cy - 4} Z" fill="${esc(hairColor)}"/>`);
  if (hair === 'cap') p.push(`<path d="M${32 - r - 1} ${cy - 5} Q${32 - r} ${top - 5} 32 ${top - 4} Q${32 + r} ${top - 5} ${32 + r + 1} ${cy - 5} Z" fill="${esc(shirt)}"/><path d="M${32 + 2} ${cy - 6} Q${32 + r + 9} ${cy - 7} ${32 + r + 11} ${cy - 2} L${32 + 2} ${cy - 3} Z" fill="${esc(shirt)}" opacity=".85"/>`);
  if (hair === 'bald' && age === 'elder') p.push(`<path d="M${32 - r} ${cy} Q${32 - r - 3} ${cy - 8} ${32 - r + 3} ${cy - 10} L${32 - r + 3} ${cy + 2} Z M${32 + r} ${cy} Q${32 + r + 3} ${cy - 8} ${32 + r - 3} ${cy - 10} L${32 + r - 3} ${cy + 2} Z" fill="${esc(hairColor)}"/>`);
  if (hair === 'braids') p.push(`<circle cx="${32 - r - 1}" cy="${cy + 14}" r="3.4" fill="${esc(hairColor)}"/><circle cx="${32 + r + 1}" cy="${cy + 14}" r="3.4" fill="${esc(hairColor)}"/>`);
  // the face
  p.push(`<circle cx="25.5" cy="${cy + 1}" r="${eye}" fill="#22201f"/><circle cx="38.5" cy="${cy + 1}" r="${eye}" fill="#22201f"/>`);
  if (age === 'child') p.push(`<circle cx="22" cy="${cy + 7}" r="2.6" fill="#f08a8a" opacity=".45"/><circle cx="42" cy="${cy + 7}" r="2.6" fill="#f08a8a" opacity=".45"/>`);
  if (age === 'elder') p.push(`<path d="M21 ${cy - 4.5} h8 M35 ${cy - 4.5} h8" stroke="${esc(hairColor)}" stroke-width="1.6" stroke-linecap="round"/><path d="M22 ${cy + 5.5} q2 1.4 4 0 M38 ${cy + 5.5} q2 1.4 4 0" stroke="#00000033" stroke-width="1" fill="none"/>`);
  if (spec.ears === 'rooster') p.push(`<path d="M29.5 ${cy + 4} L34.5 ${cy + 4} L32 ${cy + 8} Z" fill="#e8a52b"/>`);
  else if (spec.ears === 'cat') p.push(`<path d="M30.6 ${cy + 4.5} L33.4 ${cy + 4.5} L32 ${cy + 6.4} Z" fill="#f2a9b5"/><path d="M24 ${cy + 6} h-8 M24 ${cy + 8} h-7 M40 ${cy + 6} h8 M40 ${cy + 8} h7" stroke="#22201f" stroke-width=".6"/>`);
  else if (spec.ears === 'dog') p.push(`<ellipse cx="32" cy="${cy + 5}" rx="2.4" ry="1.7" fill="#22201f"/>`);
  if (spec.beard) p.push(`<path d="M${32 - r + 3} ${cy + 4} Q32 ${cy + r + 9} ${32 + r - 3} ${cy + 4} Q32 ${cy + 14} ${32 - r + 3} ${cy + 4} Z" fill="${esc(hairColor)}"/>`);
  p.push(`<path d="M27 ${cy + 9} Q32 ${cy + 13.5} 37 ${cy + 9}" stroke="#7a2e2e" stroke-width="1.7" fill="none" stroke-linecap="round"/>`);
  if (spec.glasses) p.push(`<g fill="none" stroke="#2b2b33" stroke-width="1.3"><circle cx="25.5" cy="${cy + 1}" r="4.6"/><circle cx="38.5" cy="${cy + 1}" r="4.6"/><path d="M30.1 ${cy + 1} h3.8"/></g>`);
  return p.join('');
}

function building(spec) {
  const kind = spec.building;
  if (!BUILDINGS.includes(kind)) throw new Error(`A building is ${BUILDINGS.join(', ')}, not ${JSON.stringify(kind)}`);
  const wall = spec.color ?? (kind === 'school' ? '#b5651d' : kind === 'hall' ? '#c9c2b0' : '#9aa7b5');
  const p = [`<rect width="64" height="64" fill="#dbe9f6"/><rect y="52" width="64" height="12" fill="#b9d3a8"/>`];
  if (kind === 'hall') p.push(`<path d="M8 26 L32 10 L56 26 Z" fill="${esc(wall)}" stroke="#00000022"/><rect x="11" y="26" width="42" height="27" fill="${esc(wall)}"/>` + [17, 26, 35, 44].map((x) => `<rect x="${x}" y="28" width="3.4" height="24" fill="#ffffffaa"/>`).join('') + `<rect x="28" y="40" width="8" height="13" fill="#5a3a22"/>`);
  else p.push(`<rect x="9" y="22" width="46" height="31" fill="${esc(wall)}"/><rect x="7" y="18" width="50" height="5" fill="#00000033"/>` + [14, 25, 39, 48].map((x) => `<rect x="${x - 2}" y="28" width="7" height="8" fill="#e9f4ff"/>`).join('') + `<rect x="28" y="40" width="8" height="13" fill="#5a3a22"/>`);
  if (kind === 'school') p.push(`<path d="M32 18 V5" stroke="#555" stroke-width="1.4"/><path d="M32 5 L42 8.5 L32 12 Z" fill="#d83a2b"/>`);
  return p.join('');
}

// color: the ink (a #rgb / #rrggbb colour or a colour name; the default is the terminal green), background likewise: so that characters that are faces are told apart by colour.
const cssColor = (c, what) => { if (c === undefined) return null; if (typeof c !== 'string' || !/^(#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|[a-zA-Z]{3,20})$/.test(c)) throw new Error(`An ascii portrait's ${what} is a colour: #rgb, #rrggbb or a colour name`); return c; };
function ascii(lines, spec = {}) {
  const ink = cssColor(spec.color, 'color') ?? '#8ff0a4', paper = cssColor(spec.background, 'background') ?? '#12161c';
  if (!Array.isArray(lines) || !lines.length || lines.length > 5 || lines.some((l) => typeof l !== 'string' || l.length > 9 || /[^\x20-\x7e]/.test(l))) {
    throw new Error('An ascii portrait is 1 to 5 lines of at most 9 typewriter characters each');
  }
  const size = Math.min(13, 58 / Math.max(...lines.map((l) => l.length), 1) / 0.6, 56 / lines.length / 1.15);
  const startY = 32 - ((lines.length - 1) * size * 1.15) / 2 + size * 0.34;
  return `<rect width="64" height="64" fill="${paper}"/>` + lines.map((l, i) =>
    `<text x="32" y="${(startY + i * size * 1.15).toFixed(2)}" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="${size.toFixed(2)}" text-anchor="middle" fill="${ink}" xml:space="preserve">${esc(l)}</text>`).join('');
}

const emoji = (e) => {
  if (typeof e !== 'string' || !e.trim() || [...e].length > 8) throw new Error('An emoji portrait is one emoji');
  return `<rect width="64" height="64" fill="#fff7df"/><text x="32" y="47" font-size="42" text-anchor="middle">${esc(e)}</text>`;
};

// The picture of a portrait description: an address a page can show (a data URI, or the link a { url } names).
// `named`: what the face is of (its id), so a face nothing is said about is still that individual's own.
export function portraitImage(spec, named = '') {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw new Error('A portrait is { emoji }, { ascii }, { face }, { building }, { svg } or { url }');
  const kinds = ['emoji', 'ascii', 'face', 'building', 'svg', 'url'].filter((k) => k in spec);
  if (kinds.length !== 1) throw new Error(`A portrait is one of emoji, ascii, face, building, svg, url; this one has ${kinds.length ? kinds.join(' and ') : 'none of them'}`);
  if (kinds[0] === 'url') {
    if (!/^https?:\/\//.test(String(spec.url))) throw new Error('A portrait\'s url is an http(s) address');
    return String(spec.url);
  }
  let inner;
  if (kinds[0] === 'svg') {
    const m = /^\s*<svg\b[^>]*>([\s\S]*)<\/svg>\s*$/.exec(String(spec.svg));
    if (!m || /<script|\bon[a-z]+\s*=|javascript:/i.test(spec.svg)) throw new Error('A portrait\'s svg is one <svg viewBox="0 0 64 64"> element with no script in it');
    inner = m[1];
  } else inner = kinds[0] === 'emoji' ? emoji(spec.emoji) : kinds[0] === 'ascii' ? ascii(spec.ascii, spec) : kinds[0] === 'face' ? face(spec.face ?? {}, named) : building(spec);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><metadata id="${MARK}">${esc(JSON.stringify(spec))}</metadata>${inner}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// The description a picture was drawn from; a picture that was never one of ours is the link it is.
export function portraitSpec(image) {
  const text = String(image ?? '');
  if (!text) return null;
  if (!text.startsWith('data:image/svg+xml')) return { url: text };
  const svg = decodeURIComponent(text.slice(text.indexOf(',') + 1));
  const m = new RegExp(`<metadata id="${MARK}">([\\s\\S]*?)</metadata>`).exec(svg);
  if (!m) return { svg };
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&'));
}
