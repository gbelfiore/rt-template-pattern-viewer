# rt-template-pattern-viewer

Libreria React per renderizzare un `TemplatePatternJsonConf` con dati offerta posizionali.

## Installazione

```bash
npm install @retailtech/template-pattern-viewer
```

## Storybook

```bash
npm run storybook
```

Build statica:

```bash
npm run build-storybook
```

## Utilizzo

```tsx
import { TemplatePatternRenderer, type TemplatePatternJsonConf } from "@retailtech/template-pattern-viewer";

const templatePattern: TemplatePatternJsonConf = /* jsonConf salvato */;

const data = {
  offers: [
    {
      offer_title: "Caffe in grani 1kg",
      offer_description: "Miscela arabica",
      offer_image: { url: "https://cdn.example.com/offer1.png" },
      brand_logo: { url: "https://cdn.example.com/brand1.png" },
      custom_badges: {
        custom_badge_1: { url: "https://cdn.example.com/badge1.png" }
      },
      custom_fields: {
        custom_field_1: "2x1"
      },
      price: {
        fullPrice: "6.99",
        discounted: "4.99",
        discount: "29",
        unitType: "pz"
      }
    }
  ],
  options: {
    onMissingOffer: "empty",
    onExtraOffer: "truncate",
    cellOrder: "by-cell-key"
  }
};

export default function App() {
  return <TemplatePatternRenderer templatePattern={templatePattern} data={data} />;
}
```

Il componente usa larghezza `100%` del contenitore e calcola:

- `gridSize = containerWidth / templatePattern.settings.numColumns`
- `height = gridSize * templatePattern.settings.numRows`

Sono disponibili dataset di esempio esportati:

- `DEFAULT_TEMPLATE_PATTERN`
- `DEFAULT_RENDER_DATA`
