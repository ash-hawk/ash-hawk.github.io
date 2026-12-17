# Ashlynne Hawkins portfolio design guide

Use this guide when editing [Ashlynne’s portfolio](https://ash-hawk.github.io/). It records the decisions behind the current design so each edit can feel like part of the same website.

## What employers should see

Make it easy to find the résumé, scan the projects, and understand what Ashlynne personally did. A **Case study** explains the problem, the scope of the work, and the decisions behind it. **View project** or **Live site** lets someone try the result. **Team repo** opens the original team’s code and contribution history.

## Visual system

Use the tokens in the portfolio’s [styles.css](styles.css). The main surfaces are warm off-white and dark navy. Use navy for Personal Projects, the Website features sections, and the footer. Keep page introductions and supporting sections light.

| Use | Token | Color |
| --- | --- | --- |
| Page background | `--paper` | `#FBFBF7` |
| Cards and light text on navy | `--white` | `#FFFEFA` |
| Headings and primary text | `--ink` | `#172235` |
| Body copy on light backgrounds | `--muted` | `#475365` |
| Section backgrounds and primary buttons | `--accent` | `#202C43` |
| Fine rules and card borders | `--line` | `#CED6E3` |
| Button outlines and separator dots | `--accent-outline` | `#7789A3` |
| Text on navy and light hover fills | `--accent-soft` | `#E6EDF7` |
| Visible keyboard focus | `--focus` | `#456394` |

- **Typography.** Use Instrument Serif for the wordmark, display headings, and project titles. Use DM Sans for body copy, buttons, navigation, and feature subheadings. The résumé has its own document-style typography with Aptos body text and a Book Antiqua-style name heading.
- **Scale.** The homepage name can be large. Case study project names are compact, using the existing `1.75–2.5rem` range. The section headings carry the visual weight. Use the shared `.shell` gutters and align headings, copy, and images to that grid.
- **Dividers.** Use thin, pale lines where they clarify structure, such as between the two case study intro columns or above the card actions. Give the navy and light sections room at their edges.

## Shared navigation and footer

- Keep the header order **About · Projects · Resume · LinkedIn · GitHub** with small dots between items. Keep the wordmark and primary navigation in the same positions across pages.
- Projects opens on click or tap. Its small chevron sits after the label and flips when open, following the Our Pillars dropdown on Solomon Rise & Care. The panel opens below the trigger and closes on Escape, an outside click, or link selection. Keep **All projects** bold at the top, followed by the case studies. Use a soft background for hover and the current item, with plain text in the open list.
- Keep the footer compact, navy, and left-aligned with the rest of the page. The desktop pattern is **Let’s connect | Phone · Email · LinkedIn**. Keep the three contact labels in that order and let the label sit above them on small screens.

## Homepage and project cards

- Keep the portrait on the left and the introduction on the right at desktop widths. On phones the portrait comes first.
- Keep the project cards light on navy. Each card needs a short project description, a date, and two small outlined actions in one row. Use **Case study** followed by **View project**. The card can grow slightly on hover. The two buttons are the navigation targets.
- Keep cards within their assigned columns so titles, text, and dates stay visible. When the carousel overflows, show small left and right chevrons below the cards at the right edge. Use the existing snap scrolling, visible focus, and reduced-motion behavior.

## Case study template

1. Start with the outlined **← Back to projects** button on its own line above a compact, left-aligned project title.
2. Put **What the client asked for** beside **My role on the team** on the light background. For Roomie, use **What roommates needed**. Aim for similar text heights using substantive details or a tighter edit. Stack these sections on narrow screens.
3. Use a navy **Website features** section. Images go on the left on desktop and above the text on mobile. Place **Live site** and **Team repo** in that order after the feature descriptions. Keep the buttons outlined with light text on navy and give them a light fill with navy text on hover or keyboard focus.
4. Add a supporting section when there is a distinct deliverable, as with the Solomon Rise & Care brand kit. Keep the artifact image on the left, the explanation on the right, and the PDF action under that explanation. On a light background, outlined case study actions fill navy on hover or keyboard focus.

## Images and captions

- Pick screenshots that show what someone can do. Roomie shows its dashboard, a chore rotation, and repayment. Career Launchpad shows quiz matches leading to career profiles and interview practice. Solomon Rise & Care shows the Impact Map and the brand guide.
- Use the built website or a clearly described local demo, with sample data for personalized views. Use project research boards to inform the case study copy. When a screenshot needs a different shape, capture the interface at a suitable viewport or frame one complete interaction. Keep the image’s native ratio, with readable labels and controls.
- Put a short caption directly below each image that says what it demonstrates. Pair it with descriptive alt text. Keep screenshots as static figures and put navigation in the labeled actions beside them.

## Copy and résumé

- Use direct, first-person language and concrete examples. Start with the client or users’ need, then explain what Ashlynne led and what the team built together. Use `I` for individual work and `we` for shared work.
- Explain the outcome of a feature for the user. Keep planning-tool names and process details only when they help explain a meaningful decision. Verify specifics against the team brief, project boards, or source code. Use **website** for Roomie and Career Launchpad and **mobile field app** for the Solomon Rise & Care field tool.
- Keep the filled navy **Download PDF** button at the top right of the résumé header on desktop. Let the header wrap on narrow screens. Keep it adjacent to the name and contact block.

## Before handing back a design edit

Reuse the shared HTML and CSS patterns across all affected pages. For layout changes, check a narrow phone width, an intermediate width, and a desktop width. Check wrapping, visible focus, the open Projects menu, and the case study links when they are affected.
