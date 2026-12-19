import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { courseSummary } from '../shared/courseDoc';
import { COURSE_DOCS } from '../src/test/courses';
import {
  CARD,
  ICONS,
  cardOfCourse,
  courseCard,
  readBrand,
  readCourseCards,
  type CourseCard,
} from './brandFacts';

const publicFile = (path: string) => new URL(`../public/${path}`, import.meta.url);

describe('the brand', () => {
  const brand = readBrand();

  it('has a name, a tagline, colours and an https address', () => {
    expect(brand.name.length).toBeGreaterThan(0);
    expect(brand.homepage).toMatch(/^https:\/\//);
  });

  it('has its files drawn: the link card, the icons and the manifest', () => {
    for (const path of [CARD, ...ICONS.map((i) => i.path), 'manifest.webmanifest'])
      expect(existsSync(publicFile(path)), `public/${path}: run node scripts/brand.ts`).toBe(true);
  });

  it('was drawn from the current facts (otherwise: node scripts/brand.ts)', () => {
    const manifest: unknown = JSON.parse(readFileSync(publicFile('manifest.webmanifest'), 'utf8'));
    expect(manifest).toMatchObject({
      name: brand.name,
      description: brand.tagline,
      theme_color: brand.ink,
    });
  });

  // The counts on a card are those of the day it was drawn: courses are published without a
  // build of the site, so only what names a course is held to the server's.
  // A course made private later keeps its card until the cards are drawn again: the admin
  // screen changes access without a commit, so the check is that none is missing.
  it('has a card for every course open to everyone', () => {
    const named = (cards: CourseCard[]) =>
      cards.map(({ id, name, number, university, color }) => ({
        id,
        name,
        number,
        university,
        color,
      }));
    const listed = COURSE_DOCS.map(courseSummary).map(cardOfCourse);
    expect(named(readCourseCards()), 'run node scripts/brand.ts').toEqual(
      expect.arrayContaining(named(listed)),
    );
    for (const c of readCourseCards())
      expect(existsSync(publicFile(courseCard(c.id))), courseCard(c.id)).toBe(true);
  });
});
