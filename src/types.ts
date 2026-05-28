export type TemplatePatternComponentKind =
  | "offer_image"
  | "offer_title"
  | "brand_logo"
  | "custom_badge"
  | "static_badge"
  | "offer_description"
  | "static_field"
  | "custom_field"
  | "price";

export interface IPriceBlockPosition {
  rowStart: number;
  rowEnd: number;
  colStart: number;
  colEnd: number;
}

export interface ITemplatePatternSettings {
  showGrid: boolean;
  numColumns: number;
  numRows: number;
  background: {
    color?: string;
    url?: string;
    position?: string;
    repeat?: "no-repeat" | "repeat" | "repeat-x" | "repeat-y";
    size?: string;
  };
}

export interface ITemplatePatternComponentElement {
  label: string;
  layer: number;
  kind: TemplatePatternComponentKind;
  position: IPriceBlockPosition;
  properties: unknown;
}

export interface ITemplatePatternCellElement {
  label: string;
  layer: number;
  position: IPriceBlockPosition;
  properties: {
    box?: {
      color?: string;
    };
  };
  components: Record<string, ITemplatePatternComponentElement>;
}

export interface TemplatePatternJsonConf {
  settings: ITemplatePatternSettings;
  cells: Record<string, ITemplatePatternCellElement>;
  mainFields?: Record<string, unknown>;
}

export type RenderOptions = {
  onMissingOffer?: "empty" | "hide-cell" | "keep-placeholder";
  onExtraOffer?: "truncate" | "paginate" | "error";
  cellOrder?: "by-cell-key" | "by-layer" | "by-grid-position";
};

export type OfferRenderData = {
  offer_image?: { url: string };
  offer_title?: string;
  offer_description?: string;
  brand_logo?: { url: string };
  custom_badges?: Record<string, { url: string }>;
  custom_fields?: Record<string, string>;
  price?: {
    fullPrice?: string;
    discounted?: string;
    discount?: string;
    unitType?: string;
    textCustom?: Array<{ id: string; value: string }>;
    customBadgeUrl?: string;
    badges?: Record<string, boolean>;
  };
};

export type TemplatePatternRenderData = {
  offers: OfferRenderData[];
  options?: RenderOptions;
};

export type TemplatePatternRendererProps = {
  templatePattern: TemplatePatternJsonConf;
  data: TemplatePatternRenderData;
  className?: string;
  onPaginate?: (ctx: {
    overflowOffers: OfferRenderData[];
    orderedCellKeys: string[];
  }) => void;
};
