import { defineField, defineType } from "sanity";

export const diagramEmbedBlock = defineType({
  type: "object",
  name: "diagramEmbed",
  title: "Diagram",
  icon: () => "◫",
  fields: [
    defineField({
      name: "diagramKey",
      title: "Diagram",
      type: "string",
      description: "Choose the diagram rendered with this caption.",
      options: {
        list: [
          {
            title: "Figure 1 — Single/Double-Loop Learning",
            value: "loop-learning",
          },
          {
            title: "Figure 2 — Revision Cost Curve",
            value: "revision-cost",
          },
          {
            title: "Figure 3 — Signal Filter",
            value: "signal-filter",
          },
          {
            title: "Figure 4 — Three Moments Timeline",
            value: "three-moments",
          },
          { title: "Figura 1 — Como se forma o platô", value: "durable-investment" },
          { title: "Figura 2 — A evidência que nunca foi produzida", value: "durable-evidence" },
          { title: "Figura 3 — Estabilidade e recombinação", value: "durable-units" },
          { title: "Figura 4 — Até onde se propaga uma mudança?", value: "durable-networks" },
          { title: "Figura 5 — A continuidade que esconde descontinuidades", value: "durable-revenue" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required().error("Select a diagram."),
    }),
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: 'Short identifier shown above the caption. Example: "Figure 1"',
      placeholder: "Figure 1",
      validation: (Rule) => Rule.required().max(32),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 3,
      description: "One sentence describing what the diagram shows. Displayed in italic below the diagram.",
      validation: (Rule) => Rule.required().max(280),
    }),
  ],
  preview: {
    select: {
      title: "label",
      subtitle: "diagramKey",
    },
    prepare({ title, subtitle }) {
      const labels: Record<string, string> = {
        "loop-learning": "Single/Double-Loop Learning",
        "revision-cost": "Revision Cost Curve",
        "signal-filter": "Signal Filter",
        "three-moments": "Three Moments Timeline",
        "durable-investment": "Como se forma o platô",
        "durable-evidence": "A evidência que nunca foi produzida",
        "durable-units": "Estabilidade e recombinação",
        "durable-networks": "Até onde se propaga uma mudança?",
        "durable-revenue": "A continuidade que esconde descontinuidades",
      };
      return {
        title: title || "Diagram",
        subtitle: labels[subtitle] ?? subtitle,
      };
    },
  },
});
