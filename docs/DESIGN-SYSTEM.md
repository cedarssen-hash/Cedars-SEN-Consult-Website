# Design System — Cedars Special Needs Consult

## Brand reference
The supplied Cedars logo is the primary visual reference. It features a deep-green circular emblem and green wordmark on white. The original logo asset is stored at `public/images/logo/Cedars Special Needs Consult logo.jpeg`. Use this file; do not recreate it.

## Colour direction
- Primary: deep forest green sampled from the supplied logo.
- Secondary: muted sage green.
- Supporting: light green.
- Background: white and very light warm neutrals.
- Text: deep charcoal/near-black paired with an amber accent (see "Text colours" below).
- Borders: accessible neutral grey or restrained green tint.

### Text colours — charcoal and amber
Text uses two colours: deep charcoal for reading and amber `#FFBF00` for emphasis. Amber is bright, so it only reads well on dark backgrounds. On white it is very hard to read (about 1.6:1 contrast), so use it as a highlight, never for paragraphs on light backgrounds.

| Token | Hex | Use |
|---|---|---|
| Charcoal (text) | `#1F2328` | Body text, headings, labels and navigation on white, warm-neutral and light amber backgrounds (about 15:1 on white). |
| Charcoal muted | `#4A4F55` | Secondary text such as captions, helper text and metadata (at least 4.5:1 on white). |
| Amber (accent) | `#FFBF00` | Text and icons on dark backgrounds only: charcoal (about 9.6:1) or deep forest green (about 4.9:1, so headings and large text only on green). Also used as a non-text accent on light backgrounds: heading underlines, divider strokes, small badges, icon fills and step numbers. |
| Amber deep (text-safe) | `#8A5A00` | Amber-toned text on white or warm-neutral backgrounds when warmth is wanted, such as eyebrow labels ("Our Services") and inline highlights (about 5.9:1 on white). |
| Amber tint | `#FFF4D1` | Soft background for callouts, notices and highlighted cards, with charcoal text (about 14:1). |

**Placement**
- **Body and headings:** charcoal on light backgrounds. Keep charcoal as the main reading colour across the site.
- **Section eyebrows and small labels:** amber deep on light backgrounds, or amber on dark sections.
- **Dark sections** (hero overlays, footer, Contact CTA band, mega menu "Not Sure Where to Start?" panel) in charcoal or deep forest green: white for body text and amber for headings, key phrases and links.
- **Accents:** use amber `#FFBF00` for a short underline under key headings, process-step numbers ("Reach Out → Initial Consultation → …"), icons in programme cards and the active state in navigation.
- **Buttons:** primary CTAs stay forest green with white text. A secondary highlight button can be amber with charcoal text (about 9.6:1). Never put white text on amber.
- **Focus states:** a 2–3px amber outline with a charcoal or green inner ring is clearly visible on both light and dark backgrounds.
- **Restraint:** amber is an accent. Keep it to about 10% of any screen so the forest-green and white base stays calm and professional.
- **Links in body text:** forest green with an underline, not amber, on light backgrounds.
Do not use blue as the primary brand colour. During Phase 0, sample exact logo colours if possible; otherwise propose close hex values and request approval before implementation.

## Typography
Suggested headings: Poppins. Suggested body: Inter. Use readable sizes, comfortable line-height, clear hierarchy, and restrained weights.

## Visual style
Professional, contemporary, welcoming, parent-centred, trustworthy, inclusive, clean, and uncluttered. Use white-dominant layouts, charcoal text, forest-green CTAs, restrained amber accents, restrained sage backgrounds, 12–16px card radii, subtle shadows, consistent spacing, simple icons, and clear hierarchy. Avoid childish/cartoon styling, excessive brightness, excessive animation, crowded layouts, and generic unrelated corporate photography.

## Photography and representation
Prioritise respectful imagery of Black people, particularly African children, parents, caregivers, teachers, and professionals. Relevant scenes: family interaction, learning, therapy, consultation, inclusive classrooms, parent training, and school/healthcare settings. Images must be dignified and non-stereotypical; never frame disability as tragedy or use pity-based imagery.

Pinterest is for visual inspiration only, not permission to republish. Use Cedars-approved photographs, licensed stock, or images with documented permission. Do not imply stock subjects are actual Cedars clients or staff. Use placeholders when suitable imagery is unavailable. Provide meaningful alt text; decorative images should have empty alt text.

## Accessibility and responsive design
Target WCAG 2.2 AA at minimum. Use semantic HTML, logical heading hierarchy, keyboard-accessible navigation, visible focus states, labelled forms, useful errors, reduced-motion support, responsive desktop/tablet/mobile layouts, and ensure the WhatsApp control does not obscure mobile content.

## Reusable components
Header/mobile navigation, footer, buttons/links, section containers/headings, service cards, audience cards, programme cards, FAQs, contact CTAs, form fields/validation, and breadcrumbs where useful.

## Approval
Do not lock final colour hex values until the logo has been inspected and the proposed palette presented for approval.
