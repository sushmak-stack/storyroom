# Storyroom

Storyboard dashboards for the Social Beat production team, deployed on Netlify from this repo.

| Path | What it is |
|---|---|
| `/` | Landing page |
| `/grt/` | Storyroom · GRT Jewellers (BAU rows, festival topicals, PRISM import, products, dress & continuity lock, Gemini frames, QC flags) |
| `/general/` | Storyroom for every client: the GRT edition's features without GRT branding (client, product, approver, runtime target per film) |
| `/studio/` | Storyroom Studio, the general board for any client |

Every push to `main` redeploys the site on Netlify. Roll back from Netlify → Deploys if a change misbehaves.

On Netlify, boards save in each person's browser only. The claude.ai version adds shared team boards, Claude features and Google Slides export.

The GRT edition uses its own browser-storage key (`storyroom-grt-v1`) so it doesn't mix with the Studio board on the same site.

The all-clients edition at `/general/` uses its own key (`storyroom-v1`).

## Passcode screen (Netlify only)
Every page loads `/gate.js` right after `<head>`. Keep that line when you replace a page.
Visitors type the team passcode once per browser; it is remembered for 7 days. It stops casual visitors only; it is not real security.
To change the passcode or the "Live since" badge, edit the top of `gate.js`.
