import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
    loader: glob({
        base: './src/content/blog',
        pattern: '**/*.md',
        generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        cardTitle: z.string(),
        cardDescription: z.string(),
        tag: z.string(),
        image: image(),
        imageAlt: z.string(),
        order: z.number().int().positive(),
        draft: z.boolean().default(false),
        pubDate: z.coerce.date(),
    }),
});

export const collections = { blog };