import { localeList } from "../../lib/locales";
import { defineArrayMember, defineField, defineType } from "sanity";

export const blockContentType = defineType({
  name: "blockContent",
  title: "Block Content",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "Quote", value: "blockquote" },
        { title: "Highlighted question (The Archive)", value: "question" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [
          {
            title: "External Link",
            name: "link",
            type: "object",
            fields: [
              {
                name: "href",
                title: "URL",
                type: "url",
                validation: (Rule) => Rule.required().uri({ allowRelative: true, scheme: ["https", "http", "mailto"] }),
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Alternative text",
          type: "string",
        },
      ],
    }),
    defineArrayMember({
      name: "pullQuote",
      title: "Pull quote",
      type: "object",
      fields: [
        {
          name: "text",
          title: "Text",
          type: "text",
          rows: 4,
          validation: (Rule) => Rule.required(),
        },
      ],
      preview: {
        select: { title: "text" },
        prepare: ({ title }) => ({
          title: title || "Pull quote",
          subtitle: "Flagship essay block",
        }),
      },
    }),
    defineArrayMember({
      type: "diagramEmbed",
    }),
    defineArrayMember({
      name: "channelMix",
      title: "Contratos por origem e ano",
      type: "object",
      fields: [
        defineField({ name: "locale", type: "string", options: { list: localeList }, validation: rule => rule.required() }),
        ...["caption", "channel", "yearOne", "yearTwo", "referrals", "outbound", "total", "outOf"]
          .map(name => defineField({ name, type: "string", validation: rule => rule.required() })),
        ...["referralWins1", "referralBids1", "referralWins2", "referralBids2",
          "outboundWins1", "outboundBids1", "outboundWins2", "outboundBids2"]
          .map(name => defineField({
            name, type: "number",
            validation: rule => name.includes("Bids")
              ? rule.required().integer().positive()
              : rule.required().integer().min(0).max(rule.valueOfField(name.replace("Wins", "Bids"))),
          })),
      ],
      preview: { select: { title: "caption" } },
    }),
    defineArrayMember({
      name: "epigraph",
      title: "Epigraph",
      type: "object",
      fields: [
        {
          name: "text",
          title: "Text",
          type: "text",
          rows: 4,
          validation: (Rule) => Rule.required(),
        },
      ],
      preview: {
        select: { title: "text" },
        prepare: ({ title }) => ({
          title: title || "Epigraph",
          subtitle: "Flagship essay block",
        }),
      },
    }),
  ],
});
