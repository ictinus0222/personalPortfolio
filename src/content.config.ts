import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        order: z.number().default(0),
        badge: z.string().optional(),
        draft: z.boolean().default(false),
        links: z.array(
            z.object({
                label: z.string(),
                url: z.string(),
            })
        ).optional(),
    }),
});

export const collections = { writing };
