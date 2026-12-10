// Pictures that someone put in the own-pictures folder: they can be coloured in like the built-in ones.
const FILES = import.meta.glob('../../own-pictures/*.{png,jpg,jpeg,webp,svg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export interface OwnPicture {
  id: string;
  title: string;
  url: string;
}

export const OWN_PICTURES: OwnPicture[] = Object.entries(FILES)
  .map(([path, url]) => {
    const base = path.slice(path.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '');
    return { id: `own-${base.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, title: base.replace(/[-_]+/g, ' '), url };
  })
  .sort((a, b) => a.id.localeCompare(b.id));
export const OWN_BY_ID = new Map(OWN_PICTURES.map((o) => [o.id, o]));
