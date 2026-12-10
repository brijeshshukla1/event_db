import { prisma } from './prisma.js';

export function slugify(text) {
  const slug = text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip accents: "Café" -> "Cafe"
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  // A name made only of symbols or non-Latin script would otherwise give an empty slug.
  return slug || 'event';
}

// Decision 7: "techfest", then "techfest-2", "techfest-3", ...
export async function uniqueSlug(name) {
  const base = slugify(name);
  const taken = await prisma.event.findMany({ where: { slug: { startsWith: base } }, select: { slug: true } });
  const takenSlugs = new Set(taken.map((event) => event.slug));

  if (!takenSlugs.has(base)) return base;
  let suffix = 2;
  while (takenSlugs.has(`${base}-${suffix}`)) suffix += 1;
  return `${base}-${suffix}`;
}
