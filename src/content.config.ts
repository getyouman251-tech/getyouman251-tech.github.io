import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    shortTitle: z.string(),
    subtitle: z.string(),
    series: z.string(),
    seriesSlug: z.string(),
    bookNumber: z.number().int().positive(),
    romanNumeral: z.string(),
    totalBooksInSeries: z.number().int().positive(),
    status: z.enum(['available', 'writing', 'planned']),
    statusNote: z.string(),
    progressPercent: z.number().min(0).max(100),
    publishedYear: z.number().int(),
    pageCount: z.number().int().positive(),
    chapterCount: z.number().int().positive(),
    miniArcCount: z.number().int().positive(),
    illustrationCount: z.number().int().nonnegative().optional(),
    format: z.string(),
    catalogCode: z.string(),
    spineWidthMm: z.number().positive(),
    themeAccent: z.string(),
    secondaryAccent: z.string(),
    atmosphereNote: z.string(),
    coverFront: z.string(),
    coverSpine: z.string(),
    coverBack: z.string(),
    mockupImage: z.string().optional(),
    spreadImage: z.string().optional(),
    pdfDriveId: z.string().optional(),
    pdfDriveUrl: z.string().optional(),
    pdfFileSize: z.string().optional(),
    pdfEditionLabel: z.string().optional(),
    epigraph: z.string(),
    epigraphSource: z.string().optional(),
    tagline: z.string().optional(),
    synopsisShort: z.string(),
    backCoverBlurb: z.string(),
    buyLinks: z.array(
      z.object({
        label: z.string(),
        url: z.string(),
        note: z.string().optional(),
        external: z.boolean().optional(),
      })
    ),
    hasSampleChapter: z.boolean().default(false),
    sampleSlug: z.string().optional(),
    motif: z.enum([
      'ring-astrolabe',
      'catalyst-valve',
      'fractured-pendulum',
      'seven-pillars',
      'singularity-horizon',
      'meridiana-grid',
    ]),
    toc: z
      .array(
        z.object({
          arcLabel: z.string(),
          arcTitle: z.string(),
          chapters: z.array(
            z.object({
              number: z.number().int().positive(),
              title: z.string(),
              page: z.number().int().positive(),
            })
          ),
        })
      )
      .default([]),
    exhibits: z
      .array(
        z.object({
          code: z.string(),
          title: z.string(),
          caption: z.string(),
          aspectRatio: z.string(),
          plateType: z.enum(['harbor', 'archive', 'schematic', 'bridge']),
          image: z.string().optional(),
        })
      )
      .default([]),
  }),
});

const spoilerEnum = z.enum(['none', 'book-1', 'book-2', 'book-3', 'book-4', 'book-5']);

const lore = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lore' }),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    title: z.string(),
    series: z.string(),
    seriesSlug: z.string(),
    category: z.enum(['pathway', 'artifact', 'character', 'location']),
    classification: z.string(),
    spoilerLevel: spoilerEnum,
    summary: z.string(),
    redactedNotes: z.array(z.string()).default([]),

    // Khusus Pathway (27 Pathways of Science)
    clusterNumber: z.number().int().min(1).max(7).optional(),
    clusterName: z.string().optional(),
    pathwayNumber: z.number().int().min(1).max(27).optional(),
    domain: z.string().optional(),
    storyConnection: z.string().optional(),
    sequences: z
      .array(
        z.object({
          level: z.string(),
          title: z.string(),
          description: z.string(),
          spoilerLevel: spoilerEnum.default('none'),
        })
      )
      .optional(),

    // Khusus Artefak Dual-Use
    hazardClass: z.enum(['Kelas 0', 'Kelas I', 'Kelas II', 'Kelas III', 'Kelas IV', 'Kelas V']).optional(),
    origin: z.string().optional(),
    containmentProtocol: z.string().optional(),
    dualUseUtility: z.string().optional(),

    // Khusus Indeks Tokoh
    role: z.string().optional(),
    affiliation: z.string().optional(),
    quote: z.string().optional(),
    firstAppearanceSlug: z.string().optional(),
    firstAppearanceLabel: z.string().optional(),
  }),
});

const samples = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/samples' }),
  schema: z.object({
    bookSlug: z.string(),
    bookTitle: z.string(),
    chapterNumber: z.number().int().positive(),
    chapterLabel: z.string(),
    chapterTitle: z.string(),
    arcLabel: z.string(),
    locationStamp: z.string(),
    wordCount: z.number().int().positive(),
    estimatedReadMinutes: z.number().int().positive(),
    epigraph: z.string(),
    epigraphSource: z.string().optional(),
  }),
});

export const collections = { books, lore, samples };
