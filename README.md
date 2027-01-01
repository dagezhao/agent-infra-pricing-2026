# AI Agent Infrastructure Pricing Dataset (2026 Benchmark)

> **Open, machine-readable rate cards & hidden billing multipliers across 21 AI Agent Search, Web Scraping, Cloud Browser, and Code Sandbox providers.**
>
> - **Interactive Calculators & Break-Even Matrices**: [https://agentinfracost.com](https://agentinfracost.com/)
> - **Live JSON Endpoint**: [https://agentinfracost.com/api/pricing-2026.json](https://agentinfracost.com/api/pricing-2026.json)
> - **LLM Context Index**: [https://agentinfracost.com/llms.txt](https://agentinfracost.com/llms.txt)
> - **Dataset Version**: `2027.01.1` (Last Verified: `2027-01-01`)

---

## Why This Dataset Exists

Headline pricing pages ("$20/mo", "$0.000014/sec", "100,000 credits") hide the unit-economics traps that inflate production AI agent bills by **3× to 8×**:

1. **1-Minute Session Floors vs Per-Second Standby**: Browserbase tracks to the millisecond *after* a 1-minute minimum floor—so 30,000 fast 15s Playwright tasks (125 actual hours) bill **500 hours** ([Browserbase vs Steel.dev](https://agentinfracost.com/compare/browserbase-vs-steel/) | [Browserbase vs Kernel](https://agentinfracost.com/compare/browserbase-vs-kernel/)).
2. **Modal's 3× Dedicated Sandbox Multiplier**: Modal's 1× standard function rate (`$0.0000131/core-s` = `$0.0791/hr`) jumps **3×** on Dedicated Sandboxes (`$0.00003942/physical-core-s` = `$0.00001971/vCPU-eq-s` and `$0.00000667/GiB-s` = `$0.2379/hr` for 1 core/4GB)—making sustained sandboxes **41% pricier per vCPU than E2B (`$0.000014/vCPU-s`)** once Modal's `$30/mo` free credit runs out ([E2B vs Modal Break-Even](https://agentinfracost.com/compare/e2b-vs-modal/)).
3. **Firecrawl 5× JSON Extraction & Credit Expiration**: Enabling structured JSON extraction adds +4 credits on top of base scrape = **5 credits/page total** (shrinking a 100k plan to 20k pages), and unused monthly credits do not roll over ([Firecrawl Credit Math](https://agentinfracost.com/guides/firecrawl-credit-multipliers-explained/)).
4. **8× Headful Browser & $10–$12/GB Proxy Traps**: Switching Kernel from Headless (`$0.06/hr`) to Headful jumps 8× to `$0.48/hr`, while unblocked image/video assets over `$10–$12/GB` residential proxies routinely cost 5× more than browser compute itself ([Cloud Browser Hidden Traps](https://agentinfracost.com/guides/cloud-browser-hidden-billing-traps/)).

---

## 2026 Master Rate Card Matrix (21 Providers)

| Provider | Layer | Normalized Unit Rate | Minimum Billing Granularity | Free Tier / Credits | Top Billing Gotcha |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Tavily AI](https://agentinfracost.com/pricing/tavily/)** | `search` | $8.00 / 1k Basic ($5.00–$7.50 on plans) | Per API request (1 credit Basic, 2 credits Advanced) | 1,000 credits/month ($0, no credit card) | Enabling search_depth='advanced' silently doubles consumption to 2 credits per query ($16.00/1k on PAYG). |
| **[Exa.ai](https://agentinfracost.com/pricing/exa/)** | `search` | $4.00 / 1k Lite • $7.00 / 1k Auto+Text | Per request + per-result content add-ons above 10 results | $10 free credits (~2,500 Lite searches) | Retrieving full text or LLM highlights across >10 results per query triggers additional content extraction charges. |
| **[Serper.dev](https://agentinfracost.com/pricing/serper/)** | `search` | $0.30 – $1.00 / 1k Google SERP queries | 1 credit per standard Google SERP query (10–100 results) | 2,500 free queries (one-time signup) | Returns titles, URLs, and short Google snippets only—you must pair it with Jina Reader, Firecrawl, or Crawl4AI to read full page Markdown. |
| **[Brave Search API](https://agentinfracost.com/pricing/brave-search/)** | `search` | $5.00 / 1k searches (Data for AI) | Per search call | $5.00/month credit (~1,000 requests/mo, CC required) | Commercial AI storage/RAG rights require selecting the 'Data for AI' plan ($5–$9/1k) rather than legacy display-only tiers. |
| **[Perplexity Sonar API](https://agentinfracost.com/pricing/perplexity-sonar/)** | `search` | ~$6.50–$8.00 / 1k (Sonar) • ~$18–$28 / 1k (Sonar Pro) | Per request + per 1M input/output tokens | None ($5/mo credit bundled only with $20 Perplexity Pro consumer plan) | Double-meter billing: you pay BOTH a flat per-request search fee ($5–$14/1k depending on search context depth) AND input/output token charges. |
| **[Firecrawl](https://agentinfracost.com/pricing/firecrawl/)** | `scraping` | $0.99 / 1k scrapes (Standard $99/100k) • $3.80 / 1k (Hobby) | 1 credit per /scrape; 5 credits for JSON /extract or Stealth proxy | 1,000 credits/month ($0) | Structured JSON extraction adds +4 credits on top of base scrape = 5 credits/page total (shrinking a 100k Standard plan to 20,000 JSON pages). |
| **[Jina Reader API](https://agentinfracost.com/pricing/jina-reader/)** | `scraping` | ~$0.08 / 1k avg pages ($0.02 per 1M output tokens) | Exact Markdown output token count returned | 10,000,000 free tokens on signup (no CC required) | Token-based billing penalizes long pages: scraping a 40,000-token API reference or PDF costs 10x more than a 4,000-token blog post. |
| **[Apify](https://agentinfracost.com/pricing/apify/)** | `scraping` | ~$0.60/1k (HTTP) to ~$6.50/1k (Playwright + Resi Proxy) | Actor Compute Units (RAM × hours) + Proxy GB transferred | $5.00/month recurring free usage credit | Residential proxy bandwidth ($8.00–$12.50/GB) can dwarf compute cost 5-to-1 if you don't block images, CSS, and video requests. |
| **[Crawl4AI (Self-Hosted)](https://agentinfracost.com/pricing/crawl4ai-self-hosted/)** | `scraping` | $18/mo fixed VPS (~$0.05/1k open web • ~$3.50/1k w/ proxies) | Fixed monthly VPS + third-party rotating proxy GB | 100% Free Open-Source (Apache-2.0) | Orphaned headless Chromium processes will OOM-crash an 8GB VPS within days without strict Docker memory limits and container restarts. |
| **[Browserbase](https://agentinfracost.com/pricing/browserbase/)** | `browser` | $0.10–$0.20 / hr (1-min floor, then ms) + $10–$12/GB proxy | Millisecond tracking with a strict 1-MINUTE MINIMUM floor per session | 1 browser hour/month (3 concurrent, 15-min max session) | 1-MINUTE MINIMUM TRAP: Running 60,000 short 15-second Playwright tasks (250 actual hours) bills 60,000 full minutes = 1,000 hours (4x effective cost!). |
| **[Steel.dev](https://agentinfracost.com/pricing/steel/)** | `browser` | $0.08–$0.10 / hr (billed by the second) + $6–$10/GB proxy | Exact per-second billing (no 1-minute minimum rounding) | $0/mo Launch plan (includes initial trial credits; OSS self-hostable) | Launch ($0/mo) tier caps concurrent browsers at 10 and max session length at 15 minutes; lifting those limits jumps straight to the $250/mo Scale plan. |
| **[Hyperbrowser](https://agentinfracost.com/pricing/hyperbrowser/)** | `browser` | $0.10 / hr (4GB Small, ms billing) • 2x–4x for Larger RAM | Millisecond precision with zero minimum session duration | 5,000 credits (~50 browser hours at base 4GB tier, 1 concurrent) | Upgrading browser container memory from Small (4GB) to Medium or Large for heavy WebGL/enterprise SPAs multiplies hourly burn 2x ($0.20/hr) to 4x ($0.40/hr). |
| **[Airtop (Discontinued)](https://agentinfracost.com/pricing/airtop/)** | `browser` | Discontinued (Migrate to Steel, Browserbase + Stagehand, or Hyperbrowser) | Historical credit consumption per session + AI prompt actions | Closed to new signups | PLATFORM SHUTDOWN: Airtop stopped accepting new signups and plan upgrades in 2026—do not build new production dependencies on Airtop SDKs. |
| **[Kernel (kernel.sh)](https://agentinfracost.com/pricing/kernel/)** | `browser` | $0.06 / hr Headless (1s billed, $0 standby) • $0.48 / hr Headful (8×) | Exact per-second active time ($0.0000167/s headless); $0 charged in standby | $0/mo Free plan with $5/month recurring compute credits (~83 headless hrs) | THE 8× HEADFUL JUMP: Switching from Headless ($0.06/hr) to Headful mode ($0.48/hr) multiplies compute cost by 8×—and Headful+GPU jumps to $2.88/hr (48×). |
| **[Browser-Use Cloud](https://agentinfracost.com/pricing/browser-use-cloud/)** | `browser` | $0.06 / hr (1-min min floor) + $5/GB residential proxy (stealth incl.) | Billed per minute with a 1-minute session minimum; $5/GB managed residential proxy | Pure PAYG ($0/mo subscription; $5 minimum credit top-up) | Enforces a 1-minute minimum per session (a 15-second task bills 60s = $0.001/session, 4× actual time—still cheaper than Browserbase's $0.002/session, but pricier than Kernel/Steel per-second billing on ultra-short tasks). |
| **[Browserless](https://agentinfracost.com/pricing/browserless/)** | `browser` | $0.08–$0.15 / hr (billed yearly) • 1 unit / 30s + 6 units/MB resi proxy | 30-second increments per connection (1 unit/30s); 6 units/MB resi proxy; 10 units/CAPTCHA | Free $0/mo with 1,000 units/mo (~8 browser hrs, 2 concurrent, 2-min max session) | RESIDENTIAL PROXY UNIT BURN: Built-in residential proxies draw 6 units/MB (~6,000 units/GB = $9–$12/GB at overage rates)—just 3.3 GB of unblocked media consumes the entire 20,000-unit Prototyping allowance! |
| **[E2B](https://agentinfracost.com/pricing/e2b/)** | `sandbox` | $0.1656 / hr (2vCPU/4GB) • $0.000014/vCPU-s + $0.0000045/GiB-s | 1-second wall-clock alive time (charges while idle unless paused) | Hobby $0/mo + $100 one-time compute credit (20 concurrent, 1-hr max session) | THE $150/MO CLIFF: Crossing 20 concurrent sandboxes or needing >1-hour session lifetimes forces a $150/mo base platform fee before a single second of compute. |
| **[Daytona](https://agentinfracost.com/pricing/daytona/)** | `sandbox` | $0.1656 / hr (2vCPU/4GB) • $0.000014/vCPU-s + $0.0000045/GiB-s ($0 base fee) | Per-second wall-clock active execution | $200 free compute trial credit ($0/mo base fee) | Raw per-second CPU and RAM unit rates match E2B identically ($0.000014/vCPU-s), so un-terminated persistent workspaces accumulate $120/mo each if auto-stop TTL is disabled. |
| **[Modal Sandboxes](https://agentinfracost.com/pricing/modal/)** | `sandbox` | $0.2379 / hr Sandbox (3×: $0.00003942/core-s) • $0.0791 / hr Std Fn (-$30/mo cr) | Per-second burst max(requested, active) — 3× Sandbox rate ($0.00003942/core-s, $0.00000667/GiB-s) | $30.00/month RECURRING free compute credit (~126 free 2-vCPU/4GB Sandbox hrs/mo) | THE 3× SANDBOX MULTIPLIER TRAP: Modal Sandboxes charge 3× Modal's headline function rates ($0.00003942/physical-core-s = $0.00001971/vCPU-eq-s and $0.00000667/GiB-s = $0.2379/hr for 1 core/4GB), making dedicated sandboxes 41% MORE expensive per vCPU than E2B ($0.000014/vCPU-s) once you pass the $30/mo free credit! |
| **[Together Code Sandbox](https://agentinfracost.com/pricing/together-sandbox/)** | `sandbox` | $0.1488 / hr (2vCPU/4GB) • $0.0446/vCPU-hr + $0.0149/GiB-hr | Per-second microVM active runtime + fast memory hibernation | Bundled with Together AI initial developer credits | Requires routing billing through a unified Together AI developer account balance. |
| **[microsandbox](https://agentinfracost.com/pricing/microsandbox/)** | `sandbox` | $0.109 / hr Performance ($0.048/vCPU-hr) • $0.0165 / hr Shared ($0.007/vCPU-hr) | CPU & RAM stop billing immediately on stop; retained root disk, volumes & snapshots keep billing until deleted | Free $0 with $10 one-time credit (14-day expiry, Shared compute, up to 3 ephemeral sandboxes) | STOPPED STORAGE PERSISTS: CPU and RAM stop billing the moment a sandbox stops, but retained root disks ($0.0000625/GiB-hr ≈ $0.045/GiB-mo), persistent volumes ($0.15/GiB-mo), and snapshots ($0.08/GiB-mo) continue accruing until explicitly deleted. |

---

## Interactive Layer Calculators

- **[Full-Stack AI Agent Monthly Cost Estimator](https://agentinfracost.com/)** — Model Search + Scraping + Browser + Sandbox together
- **[AI Search & RAG Grounding Calculator](https://agentinfracost.com/calculators/agent-search-api-cost/)** — Tavily vs Exa vs Serper.dev vs Brave vs Perplexity Sonar
- **[LLM Web Scraping to Markdown Calculator](https://agentinfracost.com/calculators/llm-web-scraping-cost/)** — Firecrawl vs Jina Reader vs Apify vs Self-Hosted Crawl4AI
- **[Managed Cloud Browser Cost Calculator](https://agentinfracost.com/calculators/cloud-browser-pricing/)** — Browserbase vs Steel.dev vs Hyperbrowser (+ Airtop migration)
- **[AI Code Sandbox Compute Calculator](https://agentinfracost.com/calculators/ai-code-sandbox-cost/)** — E2B vs Modal vs Daytona vs Together Code Sandbox
- **[Build vs Buy RAG Break-Even Calculator](https://agentinfracost.com/calculators/build-vs-buy-rag-scraping/)** — DIY `Serper + Jina/Crawl4AI` vs Managed `Tavily`

---

## Quick CLI Usage

Run the zero-dependency CLI benchmark script locally with Node.js 18+:

```bash
node estimate.mjs
```

Or fetch the live normalized JSON directly in Python / TypeScript:

```bash
curl -s https://agentinfracost.com/api/pricing-2026.json | jq '.vendors[] | {id, layer, normalizedUnitLabel}'
```

---

## Contributing & License

Found an updated rate card, new concurrency tier, or undocumented credit multiplier? Open an issue or PR with a link to the vendor's official pricing documentation.

Licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)** — free to use in benchmarks, blog posts, and research papers with attribution link to **[AgentInfraCost.com](https://agentinfracost.com/)**.
