import { describe, expect, it } from 'vitest';
import { PRAYERS } from '../../src/data/prayers';
import { computePhalashrutiState } from '../../src/lib/avartan-counter';
import { buildTypstSource, docToPdfRenderDoc, serializePdfOptionsCacheKey } from '../../src/lib/typst-pdf';
import { getWatermarkSvg, resolveWatermarkTheme } from '../../src/lib/sacred-graphics';

describe('MantraPDF content & SEO slug integrity', () => {
  it('all documents use -pdf SEO slugs and have non-empty 4-language verses', () => {
    const slugs = new Set<string>();
    for (const doc of PRAYERS) {
      expect(doc.slug.endsWith('-pdf')).toBe(true);
      expect(slugs.has(doc.slug)).toBe(false);
      slugs.add(doc.slug);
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
    expect(typ).toContain('#link("https://mantrapdf.in/")');
    expect(typ).toContain('/sacred-watermark.svg');

    const noWm = buildTypstSource({
      docs: [docToPdfRenderDoc(PRAYERS[0])],
      primaryLang: 'hi',
      layout: 'single',
      theme: 'temple-manuscript',
      includeWatermark: false,
    });
    expect(noWm).not.toContain('/sacred-watermark.svg');

    expect(resolveWatermarkTheme([{ slug: 'sri-suktam-pdf' }])).toBe('devi-minimal');
    expect(resolveWatermarkTheme([{ slug: 'ganpati-atharvashirsha-pdf' }])).toBe('ganesh-face');
    expect(resolveWatermarkTheme([{ slug: 'mahamrityunjaya-mantra-pdf' }])).toBe('shiva-damaru');
    expect(resolveWatermarkTheme([{ slug: 'haripath-abhang-pdf' }])).toBe('bhajan-minimal');
    expect(getWatermarkSvg('ganesh-face')).toContain('<svg');
  });

  it('keeps footer homepage link and prayer colophon distinct and includes composer in English', () => {
    const first = docToPdfRenderDoc(PRAYERS[0]);
    const pageUrl = `https://mantrapdf.in/${first.slug}`;
    const enSource = buildTypstSource({
      docs: [first],
      primaryLang: 'en',
      layout: 'single',
      theme: 'temple-manuscript',
      siteBrand: 'MantraPDF.in',
      siteUrl: pageUrl,
    });

    expect(enSource).toContain('#link("https://mantrapdf.in/")');
    expect(enSource).toContain(`#link("${pageUrl}")`);
    expect(enSource.match(/#link\(/g)?.length).toBe(2);
    expect(enSource).toContain('Tradition / Composer:');

    const k1 = serializePdfOptionsCacheKey({
      docs: [first],
      primaryLang: 'hi',
      layout: 'single',
      theme: 'temple-manuscript',
      fontSizePt: 11,
      siteUrl: pageUrl,
    });
    const k2 = serializePdfOptionsCacheKey({
      docs: [first],
      primaryLang: 'hi',
      layout: 'single',
      theme: 'temple-manuscript',
      customHeader: 'Family Name',
      fontSizePt: 11,
      siteUrl: pageUrl,
    });
    expect(k1).not.toBe(k2);
  });
});
