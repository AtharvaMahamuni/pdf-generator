import { describe, expect, it } from 'vitest';
import { PRAYERS } from '../../src/data/prayers';
import { computePhalashrutiState } from '../../src/lib/avartan-counter';
import { buildTypstSource, docToPdfRenderDoc } from '../../src/lib/typst-pdf';

describe('MantraPDF content & schema integrity', () => {
  it('all documents have non-empty 4-language verses and unique slugs', () => {
    const slugs = new Set<string>();
    const pdfSlugs = new Set<string>();
    for (const doc of PRAYERS) {
      expect(slugs.has(doc.slug)).toBe(false);
      expect(pdfSlugs.has(doc.pdfSlug)).toBe(false);
      slugs.add(doc.slug);
      pdfSlugs.add(doc.pdfSlug);
      expect(doc.segments.length).toBeGreaterThan(0);
      for (const seg of doc.segments) {
        expect(seg.hi.trim().length).toBeGreaterThan(0);
        expect(seg.mr.trim().length).toBeGreaterThan(0);
        expect(seg.hinglish.trim().length).toBeGreaterThan(0);
        expect(seg.en.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe('Avartan Phalashruti loop logic', () => {
  it('dims Phalashruti in intermediate rounds and highlights on final round', () => {
    expect(computePhalashrutiState(1, 1)).toBe('normal');
    expect(computePhalashrutiState(21, 1)).toBe('dimmed');
    expect(computePhalashrutiState(21, 20)).toBe('dimmed');
    expect(computePhalashrutiState(21, 21)).toBe('active-final');
  });
});

describe('Typst PDF source generation', () => {
  it('builds single-language, dual-column, custom header, and 21-Avartan grid', () => {
    const typ = buildTypstSource({
      docs: [docToPdfRenderDoc(PRAYERS[0])],
      primaryLang: 'hi',
      secondaryLang: 'en',
      layout: 'dual-columns',
      theme: 'temple-manuscript',
      customHeader: 'Sharma Family Sankashti Puja',
      includeAvartanGrid: true,
      avartanGridCount: 21,
      siteBrand: 'MantraPDF.in',
    });
    expect(typ).toContain('Sharma Family Sankashti Puja');
    expect(typ).toContain('21-Avartan / Japa Recitation Tracker');
    expect(typ).toContain('Noto Serif Devanagari');
  });
});
