import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type {
  IPriceBlockPosition,
  ITemplatePatternCellElement,
  OfferRenderData,
  TemplatePatternComponentKind,
  TemplatePatternRendererProps,
} from "./types";

const DEFAULT_OPTIONS = {
  onMissingOffer: "empty",
  onExtraOffer: "truncate",
  cellOrder: "by-cell-key",
} as const;

function safeGridValue(n: number | undefined, fallback: number): number {
  if (!Number.isFinite(n) || !n || n <= 0) return fallback;
  return n;
}

function toPx(position: IPriceBlockPosition, gridSize: number) {
  const widthCols = Math.max(0, position.colEnd - position.colStart);
  const heightRows = Math.max(0, position.rowEnd - position.rowStart);
  return {
    left: position.colStart * gridSize,
    top: position.rowStart * gridSize,
    width: widthCols * gridSize,
    height: heightRows * gridSize,
  };
}

function cellKeyRank(cellKey: string): number {
  const match = cellKey.match(/^cell_(\d+)$/);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

function orderCells(
  cells: Record<string, ITemplatePatternCellElement>,
  order: "by-cell-key" | "by-layer" | "by-grid-position",
): string[] {
  const entries = Object.entries(cells);
  if (order === "by-layer") {
    return entries
      .sort((a, b) => {
        const layer = a[1].layer - b[1].layer;
        if (layer !== 0) return layer;
        return cellKeyRank(a[0]) - cellKeyRank(b[0]);
      })
      .map(([key]) => key);
  }

  if (order === "by-grid-position") {
    return entries
      .sort((a, b) => {
        const row = a[1].position.rowStart - b[1].position.rowStart;
        if (row !== 0) return row;
        const col = a[1].position.colStart - b[1].position.colStart;
        if (col !== 0) return col;
        return cellKeyRank(a[0]) - cellKeyRank(b[0]);
      })
      .map(([key]) => key);
  }

  return entries
    .sort((a, b) => {
      const rank = cellKeyRank(a[0]) - cellKeyRank(b[0]);
      if (rank !== 0) return rank;
      return a[0].localeCompare(b[0]);
    })
    .map(([key]) => key);
}

function imageUrlForKind(
  kind: TemplatePatternComponentKind,
  componentKey: string,
  componentProperties: unknown,
  offer: OfferRenderData | undefined,
): string {
  if (!offer) return "";
  if (kind === "offer_image") return offer.offer_image?.url ?? "";
  if (kind === "brand_logo") return offer.brand_logo?.url ?? "";
  if (kind === "custom_badge") return offer.custom_badges?.[componentKey]?.url ?? "";
  if (kind === "static_badge" && componentProperties && typeof componentProperties === "object") {
    const props = componentProperties as Record<string, unknown>;
    return typeof props.url === "string" ? props.url : "";
  }
  return "";
}

function textForKind(
  kind: TemplatePatternComponentKind,
  componentKey: string,
  componentProperties: unknown,
  offer: OfferRenderData | undefined,
): string {
  if (kind === "offer_title") return offer?.offer_title ?? "";
  if (kind === "offer_description") return offer?.offer_description ?? "";
  if (kind === "custom_field") return offer?.custom_fields?.[componentKey] ?? "";
  if (kind === "static_field" && componentProperties && typeof componentProperties === "object") {
    const props = componentProperties as Record<string, unknown>;
    return typeof props.text === "string" ? props.text : "";
  }
  return "";
}

function componentFontStyles(properties: unknown): Record<string, string | number | undefined> {
  if (!properties || typeof properties !== "object") return {};
  const font = (properties as { font?: Record<string, unknown> }).font;
  if (!font) return {};
  const family = typeof font.family === "string" ? font.family : undefined;
  const size = typeof font.size === "string" ? font.size : undefined;
  const color = typeof font.color === "string" ? font.color : undefined;
  const align = typeof font.align === "string" ? font.align : undefined;
  return {
    fontFamily: family,
    fontSize: size,
    color,
    textAlign: align as "left" | "center" | "right" | undefined,
  };
}

function priceText(offer: OfferRenderData | undefined): string {
  if (!offer?.price) return "";
  const p = offer.price;
  if (p.discounted) return `${p.discounted}${p.unitType ? `/${p.unitType}` : ""}`;
  if (p.fullPrice) return `${p.fullPrice}${p.unitType ? `/${p.unitType}` : ""}`;
  if (p.discount) return `-${p.discount}%`;
  return "";
}

function Placeholder({ label }: { label: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        color: "#64748b",
        textAlign: "center",
        padding: 4,
      }}
    >
      {label}
    </div>
  );
}

export function TemplatePatternRenderer({
  templatePattern,
  data,
  className,
  onPaginate,
}: TemplatePatternRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const options = {
    ...DEFAULT_OPTIONS,
    ...(data.options ?? {}),
  };

  const numColumns = safeGridValue(templatePattern.settings?.numColumns, 1);
  const numRows = safeGridValue(templatePattern.settings?.numRows, 1);
  const gridSize = containerWidth > 0 ? containerWidth / numColumns : 0;

  const orderedCellKeys = useMemo(
    () => orderCells(templatePattern.cells ?? {}, options.cellOrder),
    [templatePattern.cells, options.cellOrder],
  );

  const overflowOffers =
    data.offers.length > orderedCellKeys.length
      ? data.offers.slice(orderedCellKeys.length)
      : [];

  if (overflowOffers.length > 0 && options.onExtraOffer === "error") {
    throw new Error(
      `TemplatePatternRenderer: ricevute ${data.offers.length} offerte ma il template ha ${orderedCellKeys.length} celle.`,
    );
  }

  useLayoutEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width ?? 0;
      setContainerWidth(next);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (overflowOffers.length === 0) return;
    if (options.onExtraOffer !== "paginate") return;
    onPaginate?.({ overflowOffers, orderedCellKeys });
  }, [overflowOffers, options.onExtraOffer, onPaginate, orderedCellKeys]);

  const canvasHeight = gridSize * numRows;
  const settingsBg = templatePattern.settings?.background ?? {};
  const bgCss =
    settingsBg.url && settingsBg.url.trim()
      ? `url(${settingsBg.url}) ${settingsBg.position ?? "center"} / ${settingsBg.size ?? "contain"} ${settingsBg.repeat ?? "no-repeat"}`
      : settingsBg.color ?? "transparent";

  const gridBackground =
    templatePattern.settings?.showGrid && gridSize > 0
      ? {
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.3) 1px, transparent 1px)",
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }
      : {};

  return (
    <div ref={containerRef} className={className} style={{ width: "100%" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: canvasHeight,
          background: bgCss,
          overflow: "hidden",
          ...gridBackground,
        }}
      >
        {orderedCellKeys.map((cellKey, index) => {
          const cell = templatePattern.cells[cellKey];
          if (!cell || gridSize <= 0) return null;

          const offer = data.offers[index];
          const missingOffer = !offer;
          if (missingOffer && options.onMissingOffer === "hide-cell") return null;

          const cellPx = toPx(cell.position, gridSize);
          const cellBackground = cell.properties?.box?.color ?? "transparent";
          const components = Object.entries(cell.components ?? {}).sort(
            (a, b) => a[1].layer - b[1].layer,
          );

          return (
            <div
              key={cellKey}
              style={{
                position: "absolute",
                left: cellPx.left,
                top: cellPx.top,
                width: cellPx.width,
                height: cellPx.height,
                zIndex: cell.layer,
                background: cellBackground,
                boxSizing: "border-box",
                overflow: "hidden",
              }}
            >
              {components.map(([componentKey, component]) => {
                const compPx = toPx(component.position, gridSize);
                const commonStyle: React.CSSProperties = {
                  position: "absolute",
                  left: compPx.left,
                  top: compPx.top,
                  width: compPx.width,
                  height: compPx.height,
                  zIndex: component.layer,
                  boxSizing: "border-box",
                  overflow: "hidden",
                };

                if (component.kind === "price") {
                  const content = priceText(offer);
                  if (!content && options.onMissingOffer === "empty" && missingOffer) return null;
                  return (
                    <div
                      key={componentKey}
                      style={{
                        ...commonStyle,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: 20,
                        color: "#0f172a",
                      }}
                    >
                      {content || <Placeholder label={component.label} />}
                    </div>
                  );
                }

                if (
                  component.kind === "offer_image" ||
                  component.kind === "brand_logo" ||
                  component.kind === "custom_badge" ||
                  component.kind === "static_badge"
                ) {
                  const url = imageUrlForKind(
                    component.kind,
                    componentKey,
                    component.properties,
                    offer,
                  );
                  if (!url) {
                    if (options.onMissingOffer === "empty" && missingOffer) return null;
                    return (
                      <div key={componentKey} style={commonStyle}>
                        <Placeholder label={component.label} />
                      </div>
                    );
                  }
                  return (
                    <img
                      key={componentKey}
                      src={url}
                      alt={component.label}
                      style={{
                        ...commonStyle,
                        objectFit: "contain",
                      }}
                    />
                  );
                }

                const text = textForKind(
                  component.kind,
                  componentKey,
                  component.properties,
                  offer,
                );
                if (!text && options.onMissingOffer === "empty" && missingOffer) return null;
                const fontStyles = componentFontStyles(component.properties);
                return (
                  <div
                    key={componentKey}
                    style={{
                      ...commonStyle,
                      ...fontStyles,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: 4,
                      whiteSpace: "pre-wrap",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {text || <Placeholder label={component.label} />}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
