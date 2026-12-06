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

Static HTML/CSS/JS. No application build. GitHub Pages is meant to be served from the `main` branch, repository **root**.

- This sample is published at https://mjyf4.github.io/precious-metals-agent-brief/ (GitHub Pages from `main`, repository root).
- Or open `index.html` locally after cloning.

### Enable GitHub Pages (owner, one-time)

The tokens available to publish this repo **cannot write Pages settings** (`POST /repos/.../pages` returns `403 Resource not accessible by integration`). A logged-in owner with admin access needs to turn Pages on once. After that, every push to `main` publishes the root files.

1. Open the repository: https://github.com/MJYF4/precious-metals-agent-brief
2. Click **Settings**.
3. In the left sidebar, under **Code, planning, and automation**, click **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set **Branch** to `main` and the folder to `/ (root)`.
6. Click **Save**.
7. Wait one to two minutes, then open https://mjyf4.github.io/precious-metals-agent-brief/ while logged out. You should see this brief, not a GitHub login wall.

Prerequisite: the GitHub account must have a [verified email](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/verifying-your-email-address).

## Disclaimer

This page is **not investment advice** and **not an official agency product**. Figures are taken from public releases and can revise. Live gold, silver, dollar-index, and Fed-probability series are omitted unless independently verified on a public official page.
