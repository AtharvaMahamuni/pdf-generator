import { afterEach, describe, expect, it, vi } from 'vitest';
import { PRAYERS } from '../../src/data/prayers';
import { docToPdfRenderDoc } from '../../src/lib/typst-pdf';
import { buildPdfAnalyticsPayload, trackAnalyticsEvent } from '../../src/lib/analytics';

describe('PDF download analytics helper', () => {
  afterEach(() => {
    delete (globalThis as Record<string, unknown>).window;
  });

  it('builds single-prayer and multi-prayer booklet payloads with exact filename and slugs', () => {
    const first = docToPdfRenderDoc(PRAYERS[0]);
    const second = docToPdfRenderDoc(PRAYERS[1]);

    const single = buildPdfAnalyticsPayload(
      {
        docs: [first],
        primaryLang: 'hi',
        secondaryLang: 'en',
        layout: 'dual-stacked',
        theme: 'temple-manuscript',
        fontSizePt: 11.5,
        includeAvartanGrid: true,
        avartanGridCount: 21,
      },
      'MantraPDF.in',
      '/hi/sri-suktam-pdf'
    );

    expect(single.file_name).toBe(`${first.slug}-hi.pdf`);
    expect(single.pdf_slug).toBe(first.slug);
    expect(single.pdf_title).toBe(first.titleEn);
    expect(single.pdf_mode).toBe('single');
    expect(single.pdf_count).toBe(1);
    expect(single.pdf_secondary_lang).toBe('en');
    expect(single.avartan_rounds).toBe(21);

    const booklet = buildPdfAnalyticsPayload(
      {
        docs: [first, second],
        primaryLang: 'mr',
        secondaryLang: 'en',
        layout: 'single',
        theme: 'minimal-print',
        fontSizePt: 12,
      },
      'MantraPDF.in',
      '/booklet-builder'
    );

    expect(booklet.file_name).toBe('puja-booklet-mr.pdf');
    expect(booklet.pdf_mode).toBe('booklet');
    expect(booklet.pdf_count).toBe(2);
    expect(booklet.pdf_slugs).toBe(`${first.slug},${second.slug}`);
    expect(booklet.pdf_secondary_lang).toBe('none');
  });

  it('sends events through gtag and pushes dl_* event objects to dataLayer', () => {
    const gtagSpy = vi.fn();
    const dataLayer: Array<unknown> = [];
    (globalThis as Record<string, unknown>).window = {
      gtag: gtagSpy,
      dataLayer,
    };

    trackAnalyticsEvent('pdf_download', {
      file_name: 'sri-suktam-pdf-hi.pdf',
      pdf_slug: 'sri-suktam-pdf',
    });

    expect(gtagSpy).toHaveBeenCalledWith('event', 'pdf_download', {
      file_name: 'sri-suktam-pdf-hi.pdf',
      pdf_slug: 'sri-suktam-pdf',
    });
    expect(dataLayer).toEqual([
      {
        event: 'dl_pdf_download',
        file_name: 'sri-suktam-pdf-hi.pdf',
        pdf_slug: 'sri-suktam-pdf',
      },
    ]);
  });

  it('distinguishes default downloads from modified downloads without leaking header text', () => {
    const first = docToPdfRenderDoc(PRAYERS[0]);
    const defaults = {
      primaryLang: 'hi',
      layout: 'single',
      theme: 'temple-manuscript',
      fontSizePt: 11,
      includeWatermark: true,
      includeAvartanGrid: true,
      initialSlugs: [first.slug],
    };

    const unedited = buildPdfAnalyticsPayload(
      {
        docs: [first],
        primaryLang: 'hi',
        layout: 'single',
        theme: 'temple-manuscript',
        fontSizePt: 11,
        includeWatermark: true,
        includeAvartanGrid: true,
      },
      'MantraPDF.in',
      `/${first.slug}`,
      defaults
    );

    expect(unedited.pdf_variant).toBe('default');
    expect(unedited.is_customized).toBe(false);
    expect(unedited.customization_flags).toBe('none');

    const edited = buildPdfAnalyticsPayload(
      {
        docs: [first],
        primaryLang: 'hi',
        layout: 'dual-columns',
        theme: 'minimal-print',
        fontSizePt: 12.5,
        includeWatermark: false,
        includeAvartanGrid: false,
        customHeader: 'Kulkarni Satsang',
      },
      'MantraPDF.in',
      `/${first.slug}`,
      defaults
    );

    expect(edited.pdf_variant).toBe('modified');
    expect(edited.is_customized).toBe(true);
    expect(edited.has_custom_header).toBe(true);
    expect(edited.customization_flags).toBe('font,layout,theme,no_art,header,avartan');
    expect(JSON.stringify(edited)).not.toContain('Kulkarni Satsang');
  });
});
