// Every sprite is drawn by hand here, one letter per pixel.
const FRONT = [
  '....kkkkkk....',
  '...khhhhhhk...',
  '..khhhHHhhhk..',
  '..khhhhhhhhk..',
  '..khhshhshhk..',
  '..khsssssshk..',
  '..kgkgffgkgk..',
  '..kssssssssk..',
  '...kssSSssk...',
  '....kssssk....',
  '...kjjwwjjk...',
  '..kjJjwwjJjk..',
  '..kjJjwwjJjk..',
  '..kjJjjjjJjk..',
  '..ksJjjjjJsk..',
  '..kkjjjjjjkk..',
  '...kppppppk...',
];
const BACK = [
  '....kkkkkk....',
  '...khhhhhhk...',
  '..khhHHhhhhk..',
  '..khhhhhhhhk..',
  '..khhhhhhhhk..',
  '..khhhhhhhhk..',
  '..khhhhhhhhk..',
  '..kshhhhhhsk..',
  '...khhhhhhk...',
  '....kssssk....',
  '...kjjjjjjk...',
  '..kjJjjjjJjk..',
  '..kjJjjjjJjk..',
  '..kjJjjjjJjk..',
  '..ksJjjjjJsk..',
  '..kkjjjjjjkk..',
  '...kppppppk...',
];
const SIDE = [
  '....kkkkkk....',
  '...khhhhhhk...',
  '..khhhHHhhhk..',
  '..khhhhhhhhk..',
  '..khhhhhhssk..',
  '..khhhhssssk..',
  '..khhhsfgkgk..',
  '..khhsssssssk.',
  '...khssssSk...',
  '....kssssk....',
  '....kjjjjk....',
  '...kjjJJjjk...',
  '...kjjJJjjk...',
  '...kjjJJjjk...',
  '...kjjjssjk...',
  '...kkjjjjkk...',
  '....kppppk....',
];
const LEGS = {
  front: [
    ['...kppkkppk...', '...kppkkppk...', '...kbbkkbbk...', '....kk..kk....'],
    ['...kppkkppk...', '...kppkkbbk...', '...kbbk.kk....', '....kk........'],
    ['...kppkkppk...', '...kbbkkppk...', '....kk.kbbk...', '........kk....'],
  ],
  side: [
    ['....kppppk....', '....kppppk....', '....kbbbbk....', '.....kkkk.....'],
    ['....kppppk....', '...kppkkppk...', '..kbbk..kbbk..', '...kk....kk...'],
    ['....kppppk....', '....kppppk....', '...kbbkbbk....', '....kk.kk.....'],
  ],
};
const BASE = { k: '#15151f', h: '#262634', H: '#3f4056', s: '#dda27a', S: '#b9774f', g: '#dbe9f5', f: '#8b93a3', j: '#2c3040', J: '#464c62', w: '#eceef2', p: '#5b6680', b: '#2a2430' };

export function makePerson(colors = {}, { glasses = false, cap = null, headset = false } = {}) {
  const pal = { ...BASE, ...colors };
  if (!glasses) { pal.f = pal.s; pal.g = pal.s; }
  const paint = (rows, flip) => {
    const c = document.createElement('canvas');
    c.width = 14;
    c.height = 21;
    const x = c.getContext('2d');
    rows.forEach((r, y) => [...r].forEach((ch, i) => {
      if (ch === '.') return;
      x.fillStyle = pal[ch];
      x.fillRect(flip ? 13 - i : i, y, 1, 1);
    }));
    if (cap) { x.fillStyle = cap; x.fillRect(3, 1, 8, 3); x.fillRect(2, 3, 10, 1); }
    if (headset) { x.fillStyle = '#e8701a'; x.fillRect(3, 0, 8, 1); x.fillRect(2, 1, 1, 5); x.fillRect(11, 1, 1, 5); x.fillRect(1, 5, 2, 3); x.fillRect(11, 5, 2, 3); }
    return c;
  };
  const set = (top, legs, flip) => legs.map((l) => paint([...top, ...l], flip));
  return { down: set(FRONT, LEGS.front), up: set(BACK, LEGS.front), right: set(SIDE, LEGS.side), left: set(SIDE, LEGS.side, true) };
}

const CAT = [
  '..kk....kk......',
  '.koOk..kOok.....',
  '.koookkoook.....',
  '.koOoooOook.....',
  '.kogkoogkok.....',
  '.koookkoook.kkk.',
  '..koowwook.koOk.',
  '..kkoooookkkook.',
  '.koOooOooOoook..',
  '.kooooooooooook.',
  '.kowwooooowwook.',
  '..kkkkkkkkkkkk..',
];
export function makeCat() {
  const pal = { k: '#33211c', o: '#e08a3c', O: '#f3ab5d', g: '#c9ef8a', w: '#fbeedd' };
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 12;
  const x = c.getContext('2d');
  CAT.forEach((r, y) => [...r].forEach((ch, i) => { if (pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i, y, 1, 1); } }));
  return c;
}
