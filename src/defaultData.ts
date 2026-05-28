import type { TemplatePatternJsonConf, TemplatePatternRenderData } from "./types";

export const DEFAULT_TEMPLATE_PATTERN: TemplatePatternJsonConf = {
  settings: {
    showGrid: true,
    numColumns: 20,
    numRows: 12,
    background: {
      color: "#ffffff",
      position: "center",
      repeat: "no-repeat",
      size: "cover",
    },
  },
  cells: {
    cell_1: {
      label: "Cell 1",
      layer: 1,
      position: { colStart: 0, colEnd: 10, rowStart: 0, rowEnd: 12 },
      properties: { box: { color: "#f8fafc" } },
      components: {
        offer_image_1: {
          label: "Offer image",
          layer: 1,
          kind: "offer_image",
          position: { colStart: 0, colEnd: 5, rowStart: 0, rowEnd: 8 },
          properties: {},
        },
        offer_title_1: {
          label: "Offer title",
          layer: 2,
          kind: "offer_title",
          position: { colStart: 5, colEnd: 10, rowStart: 0, rowEnd: 3 },
          properties: {
            font: { family: "Arial", size: "20px", color: "#0f172a", align: "left" },
          },
        },
        offer_description_1: {
          label: "Offer description",
          layer: 3,
          kind: "offer_description",
          position: { colStart: 5, colEnd: 10, rowStart: 3, rowEnd: 6 },
          properties: {
            font: { family: "Arial", size: "14px", color: "#334155", align: "left" },
          },
        },
        price_1: {
          label: "Price",
          layer: 4,
          kind: "price",
          position: { colStart: 5, colEnd: 10, rowStart: 8, rowEnd: 12 },
          properties: {},
        },
      },
    },
    cell_2: {
      label: "Cell 2",
      layer: 2,
      position: { colStart: 10, colEnd: 20, rowStart: 0, rowEnd: 12 },
      properties: { box: { color: "#eef2ff" } },
      components: {
        brand_logo_1: {
          label: "Brand logo",
          layer: 1,
          kind: "brand_logo",
          position: { colStart: 0, colEnd: 4, rowStart: 0, rowEnd: 3 },
          properties: {},
        },
        offer_image_1: {
          label: "Offer image",
          layer: 2,
          kind: "offer_image",
          position: { colStart: 0, colEnd: 6, rowStart: 3, rowEnd: 10 },
          properties: {},
        },
        offer_title_1: {
          label: "Offer title",
          layer: 3,
          kind: "offer_title",
          position: { colStart: 6, colEnd: 10, rowStart: 3, rowEnd: 6 },
          properties: {
            font: { family: "Arial", size: "18px", color: "#111827", align: "left" },
          },
        },
        custom_field_1: {
          label: "Custom field",
          layer: 4,
          kind: "custom_field",
          position: { colStart: 6, colEnd: 10, rowStart: 6, rowEnd: 8 },
          properties: {
            font: { family: "Arial", size: "14px", color: "#1d4ed8", align: "left" },
          },
        },
        custom_badge_1: {
          label: "Custom badge",
          layer: 5,
          kind: "custom_badge",
          position: { colStart: 6, colEnd: 10, rowStart: 0, rowEnd: 3 },
          properties: {},
        },
        price_1: {
          label: "Price",
          layer: 6,
          kind: "price",
          position: { colStart: 6, colEnd: 10, rowStart: 8, rowEnd: 12 },
          properties: {},
        },
      },
    },
  },
};

export const DEFAULT_RENDER_DATA: TemplatePatternRenderData = {
  offers: [
    {
      offer_title: "Pasta Integrale 500g",
      offer_description: "Trafilata al bronzo",
      offer_image: { url: "https://placehold.co/500x500/f1f5f9/0f172a?text=Pasta" },
      price: { fullPrice: "2.49", discounted: "1.69", discount: "32", unitType: "pz" },
    },
    {
      offer_title: "Olio EVO 1L",
      offer_description: "Prima spremitura a freddo",
      offer_image: { url: "https://placehold.co/500x500/e0e7ff/1e1b4b?text=Olio" },
      brand_logo: { url: "https://placehold.co/300x120/ffffff/111827?text=Brand" },
      custom_badges: {
        custom_badge_1: { url: "https://placehold.co/240x80/fef08a/854d0e?text=Promo" },
      },
      custom_fields: {
        custom_field_1: "Formato risparmio",
      },
      price: { fullPrice: "8.99", discounted: "6.99", discount: "22", unitType: "pz" },
    },
  ],
  options: {
    onMissingOffer: "keep-placeholder",
    onExtraOffer: "truncate",
    cellOrder: "by-cell-key",
  },
};
