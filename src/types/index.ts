import { z } from "astro:content";

export const ImageSchema = z.object({
    url: z.string(),
    width: z.number(),
    height: z.number(),
});

const featuredImageSchema = z.object({
    thumbnail: ImageSchema,
    medium: ImageSchema,
    medium_large: ImageSchema,
    large: ImageSchema,
    full: ImageSchema,
});

export const BaseWPSchema = z.object({
    id: z.number(),
    title: z.object({
        rendered: z.string(),
    }),
    content: z.object({
        rendered: z.string(),
    }),
    featured_images: featuredImageSchema,
    acf: z.object({
        subtitle: z.string(),
    }),
})

