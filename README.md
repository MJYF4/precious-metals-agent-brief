# Precious metals agent brief

A static public-data sample: a concise brief an agent would consume after the **10:00 ET window on Tuesday, 1 December 2026**, when three official U.S. releases went out at the same clock time.

The page synthesizes what those prints imply for **gold and silver (XAU / XAG)** — labor resilience, factory input prices, and growth — without treating the page as a trading signal, a live product, or an official ISM, BLS, or Census publication.

**Live site:** [https://mjyf4.github.io/precious-metals-agent-brief/](https://mjyf4.github.io/precious-metals-agent-brief/)

**Repository:** [https://github.com/MJYF4/precious-metals-agent-brief](https://github.com/MJYF4/precious-metals-agent-brief)

## What is on the page

1. An agent-facing synthesis (qualitative on rates, the dollar, and metals; no unverified market prints).
2. Three **separate** official items, each with its own reference period and sources:
   - ISM Manufacturing PMI, November 2026
   - BLS JOLTS job openings, October 2026 (USDL-26-1744)
   - Census construction spending, October 2026 (CB26-192)
3. Media coverage of the same release, merged under that item, with original links.
4. Named polls (Reuters / Dow Jones) labeled as polls, not agency fields.
5. A copyable JSON object (`brief.json`) as a complement to the HTML.

This is a work sample for a Grok for Builders application. English throughout.

## How to view it

Static HTML/CSS/JS. No application build. GitHub Pages is intended from the `main` branch, repository **root**, and is also deployed by `.github/workflows/pages.yml`.

- Public URL: https://mjyf4.github.io/precious-metals-agent-brief/
- Or open `index.html` locally after cloning.

If that URL is 404, enable Pages in the GitHub UI (the API token used to publish this repo cannot write Pages settings):

1. Open [Settings → Pages](https://github.com/MJYF4/precious-metals-agent-brief/settings/pages).
2. Under **Build and deployment → Source**, choose **GitHub Actions**, or **Deploy from a branch**.
3. If deploying from a branch: **Branch** `main`, folder `/ (root)`, then **Save**.

## Disclaimer

This page is **not investment advice** and **not an official agency product**. Figures are taken from public releases and can revise. Live gold, silver, dollar-index, and Fed-probability series are omitted unless independently verified on a public official page.
