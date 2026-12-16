# AISVIP website — accessible frontend foundation

A modular Next.js App Router starter for the AISVIP proof of concept.

## Requirements and setup

- Node.js 20.9 or later
- npm

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Shared page-content system

Every route should wrap its page-specific content in the reusable `PageContent` component:

```tsx
import { PageContent } from "@/components/accessibility/page-content";

export default function AboutPage() {
  return (
    <PageContent pageTitle="About AISVIP">
      <section aria-labelledby="about-heading">
        <h1 id="about-heading">About AISVIP</h1>
        <p>Page-specific content goes here.</p>
      </section>
    </PageContent>
  );
}
```

The shared component provides:

- Browser text-to-speech using the Web Speech API, with Listen, Pause, Resume and Stop controls.
- Content-only fullscreen using the Fullscreen API. The toolbar remains available inside fullscreen so users can exit.
- Content-only printing. The print stylesheet hides the site header, footer and toolbar and prints only `.page-content-printable`.
- An accessible status announcement for speech state and unsupported browser features.

Text-to-speech reads headings, paragraphs, list items, blockquotes and captions inside the page article. Add `data-speech-exclude="true"` to any content that should not be read. Add `data-print-exclude="true"` to elements that should not appear in print.

Browser speech voices and language availability depend on the user's browser and operating system. The default voice language is `en-NG`; pass another BCP 47 language tag using `speechLanguage` if needed.

## Sticky navigation and stacking

The global header uses `position: sticky`, `top: 0`, an isolated stacking context and a high z-index (`1000`). Page sections should not use z-index values above the site header. Avoid placing transformed or clipped wrappers around the global header. The header is a direct child of the document body, outside the page main landmark.

## Accessibility implementation notes

The starter includes semantic header, navigation, main, article and footer landmarks; a skip-to-content link; visible keyboard focus; labelled icon controls; accessible menu controls; live status announcements; high-contrast text choices; and reduced-motion handling.

The implementation is designed toward WCAG 2.2 AA, but a code scaffold alone cannot certify conformance. Before launch, test every route and interactive state with keyboard-only navigation, NVDA or VoiceOver, browser zoom at 200% and 400%, colour-contrast tools, reduced-motion settings and real mobile devices. Add captions/transcripts to media, meaningful alt text, form labels and error summaries as those features are introduced.

## Content architecture

Keep content in `src/data/` and presentation in `src/components/`. Use shared TypeScript interfaces in `src/types/`. The WordPress adapter should map CMS responses into the frontend's stable content types rather than making components depend on WordPress response shapes.

## Current proof-of-concept notes

The homepage text is illustrative. The hero visual is a CSS placeholder. Replace all copy, logo assets, contact details, statistics, partner relationships and photographs with AISVIP-approved materials before publication. Do not represent stock imagery as actual beneficiaries or project evidence.

## Suggested checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Global display and accessibility preferences

The application now includes a global `UserPreferencesProvider` wrapping the site header, page content and footer. The reading toolbar exposes:

- Light, dark and grey themes.
- Five text-size settings.
- Normal, relaxed and loose line spacing.
- High-contrast and reduced-motion preferences.
- Wider reading layout.
- Text-to-speech rate adjustment.
- Browser text-to-speech with short utterance chunks and explicit Listen, Pause, Resume and Stop states.

Preferences are stored locally in the browser by default. To synchronize authenticated users across devices, configure `NEXT_PUBLIC_USER_PREFERENCES_ENDPOINT` to an authenticated backend endpoint. The endpoint must implement:

- `GET`: return `{ "preferences": { "theme": "light", "textSize": "normal", "lineSpacing": "relaxed", "highContrast": false, "reducedMotion": false, "readingWidth": "normal", "speechRate": 1 } }` for the currently authenticated user.
- `PUT`: accept `{ "preferences": { ... } }`, validate the values server-side, and persist them against the authenticated user's ID. Use secure session cookies and `credentials: include`; never accept a user ID supplied by the browser as the authority for which account to update.
- For anonymous users, return `401` or `403`; the frontend then continues using local browser storage.

**Backend limitation:** this uploaded project contains no authentication provider, database client, or backend service. Therefore account-level persistence is an integration contract, not a completed database feature until the endpoint is connected. Do not set the endpoint variable to a placeholder URL.

## Speech synthesis notes

Speech synthesis is a browser capability and voice availability varies by browser/operating system. The reader breaks long page text into short utterances to reduce browser queue/resume failures. Test Listen, Pause, Resume and Stop in current Chrome, Edge, Firefox and Safari versions, including long pages. Browser speech synthesis does not guarantee a particular Nigerian voice; `en-NG` is a requested language tag, not a guarantee that an en-NG voice is installed.
