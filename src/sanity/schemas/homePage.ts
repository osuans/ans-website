import { defineField, defineType } from 'sanity';

const videoFields = [
  defineField({
    name: 'videoUrl',
    title: 'Video Link',
    type: 'url',
    description: 'YouTube or Vimeo link. Leave empty if uploading a video file below.',
  }),
  defineField({
    name: 'videoFile',
    title: 'Video File',
    type: 'file',
    options: { accept: 'video/*' },
    description: 'Used only when no video link is given. Keep files small (MP4, under ~100 MB).',
  }),
];

/**
 * Singleton holding the editable homepage sections. Each section renders only
 * when it has a video (or, for the featured student, a name), so an empty
 * document leaves the homepage unchanged.
 */
export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'presidentVideo',
      title: 'Message from the ANS President',
      type: 'object',
      options: { collapsible: true },
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'A Message from ANS President Mark Peters',
        }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
        ...videoFields,
      ],
    }),
    defineField({
      name: 'featuredStudent',
      title: 'Featured Graduate Student',
      type: 'object',
      options: { collapsible: true },
      fields: [
        defineField({ name: 'name', title: 'Name', type: 'string' }),
        defineField({
          name: 'program',
          title: 'Program / Research Area',
          type: 'string',
          description: 'e.g. "PhD Candidate, Nuclear Engineering"',
        }),
        defineField({ name: 'description', title: 'Short Description', type: 'text', rows: 4 }),
        defineField({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } }),
        ...videoFields,
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Homepage' }),
  },
});
