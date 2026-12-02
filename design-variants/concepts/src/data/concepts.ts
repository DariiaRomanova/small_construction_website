import type { ConceptId } from '../shared/model';
export interface ConceptInfo {
  id: ConceptId;
  name: string;
  tagline: string;
  team: string;
  rationale: string;
  unique: string[];
  palette: string[];
  type: string;
  cta: string;
  bestFor: string;
  tradeoff: string;
  refs: string;
}
export const concepts: ConceptInfo[] = [
  {
    id: 'almanaque',
    name: 'Almanaque',
    tagline: 'Editorial field almanac',
    team: 'A print-magazine studio',
    rationale:
      'Treats the contractor like a feature story about land. Authority comes from typographic craft, generous paper-white space and photography presented as plates, not from badges or stock-trust icons. It is the quietest of the four and the one that most clearly signals “careful, premium, local”.',
    unique: [
      'Services as a numbered table of contents; fences is the lead feature, the other seven expand inline',
      'Cover-story hero with oversized serif headline, drop caps, pull-quote reviews, colophon contact',
      'No shadows, no rounded corners — hairline rules and double rules only',
      'One ink button; on mobile a slim sticky bar keeps the CTA in reach',
    ],
    palette: ['#F3EEE3', '#16140F', '#B43A0D', '#E9E2D1', '#5B5446'],
    type: 'Cormorant · Literata · Manrope',
    cta: 'Ink button + underlined text links',
    bestFor:
      'Higher-value fence and stone-wall jobs, owners who judge by taste.',
    tradeoff:
      'Slower to scan than the bolder concepts; relies on photo quality.',
    refs: 'Wired / Kinfolk editorial duet',
  },
  {
    id: 'plano',
    name: 'Plano',
    tagline: 'Technical blueprint & spec sheet',
    team: 'An engineering-led product studio',
    rationale:
      'Answers the client’s real fear — vague scope and surprise costs — with the visual language of precision. Every service is a spec card, the hero is annotated like a drawing, and an estimator turns “how much, roughly?” into a ready-to-send WhatsApp message.',
    unique: [
      'Sticky § section rail on desktop, scrolling tab bar on mobile, with scroll-spy',
      'Hero fence photo annotated with dimension line and numbered callouts',
      'Estimator: pick job, enter quantity and municipality → demo range + composed message',
      'Site-plan graphic for the service area, flow-diagram process, table-style FAQ and review log',
    ],
    palette: ['#F2F4EE', '#0F2A44', '#FF5A1F', '#E6EAE1', '#465C72'],
    type: 'IBM Plex Sans · IBM Plex Mono',
    cta: 'Safety-orange offset-shadow button; estimator is the primary path',
    bestFor:
      'Comparison shoppers, drainage / wells / clearing where scope matters.',
    tradeoff:
      'More functional than emotional; demo ranges must be replaced or removed before launch.',
    refs: 'IBM Carbon, industrial-brutalist',
  },
  {
    id: 'horizonte',
    name: 'Horizonte',
    tagline: 'Cinematic golden-hour chapters',
    team: 'A film / automotive launch agency',
    rationale:
      'The landscape is the product, so the page gets out of its way. Full-viewport imagery, very little text per screen, and a chapter counter turn the scroll into a short film that ends on a single call to action.',
    unique: [
      'Full-bleed Ken-Burns hero; CTA sits directly under the headline',
      'Chapter counter and scroll progress with inline desktop links and a compact menu on smaller screens',
      'Services as a horizontal filmstrip (arrows, keyboard, scroll-snap) — vertical stack on mobile',
      'Draggable before/after for clearing, install/result toggle for drainage, stacking full-screen process stills',
    ],
    palette: ['#0D100C', '#EDE3CF', '#E8893B', '#161A13', '#A39C86'],
    type: 'Unbounded · Onest',
    cta: 'Ember pill with arrow, repeated at every chapter end',
    bestFor:
      'Emotional first impression, owners browsing on a big screen or tablet.',
    tradeoff: 'Heaviest on imagery; prices and details sit one step deeper.',
    refs: 'SpaceX, Bugatti full-bleed heroes',
  },
  {
    id: 'azulejo',
    name: 'Azulejo',
    tagline: 'Mediterranean ceramic, chat-first',
    team: 'A friendly consumer-brand studio',
    rationale:
      'The only conversion is a first WhatsApp message, so the page is built like a conversation. The hero shows what a good first message looks like, and a four-tap builder writes it for the visitor. Colour and azulejo patterning give it a local, warm identity no competitor template has.',
    unique: [
      'Animated chat mock in the hero showing an example message and reply (clearly labelled as an example)',
      'Four-tap message builder: chips, municipality, size, “I have photos” → live bubble → WhatsApp',
      'Colour-block bento services with the fence as the hero tile, plus a “can’t see your job?” tile',
      'Process, reviews and FAQ rendered as speech bubbles; mobile dock replaces the floating square',
    ],
    palette: ['#FBF6EC', '#1F3FA0', '#F2B33D', '#C8553D', '#5F6B2C'],
    type: 'Rubik',
    cta: 'Chunky ultramarine button with hard shadow; builder is the primary path',
    bestFor:
      'Mobile-first visitors who dislike formal quotes and want to “just message someone”.',
    tradeoff:
      'Playful tone suits residential jobs more than large commercial ones.',
    refs: 'Clay colour-block cards, Starbucks warmth',
  },
];
