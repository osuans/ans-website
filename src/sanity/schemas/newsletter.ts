import { defineField, defineType } from 'sanity';

export const newsletter = defineType({
  name: 'newsletter',
  title: 'Newsletter',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'e.g. "Autumn 2026 Newsletter"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issueDate',
      title: 'Issue Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'file',
      title: 'Newsletter PDF',
      type: 'file',
      options: { accept: 'application/pdf' },
      description: 'Upload the newsletter, or give a link below instead.',
    }),
    defineField({
      name: 'externalUrl',
      title: 'External Link',
      type: 'url',
      description: 'Used when no PDF is uploaded (e.g. a SharePoint or Mailchimp link).',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'draft',
      title: 'Draft',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  orderings: [
    { title: 'Issue date, newest', name: 'issueDateDesc', by: [{ field: 'issueDate', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'issueDate', media: 'coverImage' },
  },
});
