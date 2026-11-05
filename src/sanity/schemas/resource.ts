import { defineField, defineType } from 'sanity';

export const resource = defineType({
  name: 'resource',
  title: 'Resource',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 200 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Scholarship', value: 'scholarship' },
          { title: 'Fellowship', value: 'fellowship' },
          { title: 'Internship', value: 'internship' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Offered By',
      type: 'string',
      description:
        'Groups this item on the Resources page. Scholarships/fellowships: ANS, Government, or Other. Internships: Industry, National Lab, or Government.',
      options: {
        list: [
          { title: 'ANS', value: 'ans' },
          { title: 'Industry', value: 'industry' },
          { title: 'National Lab', value: 'national-lab' },
          { title: 'Government', value: 'government' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (rule) =>
        rule.custom((value, context) => {
          const type = (context.document as { type?: string } | undefined)?.type;
          if (!value || !type) return true;
          if (type === 'internship' && (value === 'ans' || value === 'other')) {
            return 'Internships use Industry, National Lab, or Government.';
          }
          if (type !== 'internship' && (value === 'industry' || value === 'national-lab')) {
            return 'Scholarships and fellowships use ANS, Government, or Other.';
          }
          return true;
        }),
    }),
    defineField({
      name: 'amount',
      title: 'Amount',
      type: 'string',
      description: 'Freeform display value, e.g. "$1,000", "$25/hr", "Varies"',
    }),
    defineField({
      name: 'frequency',
      title: 'Frequency',
      type: 'string',
    }),
    defineField({
      name: 'deadline',
      title: 'Deadline',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'eligibility',
      title: 'Eligibility',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'applicationUrl',
      title: 'Application URL',
      type: 'url',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'draft',
      title: 'Draft',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'type' },
  },
});
