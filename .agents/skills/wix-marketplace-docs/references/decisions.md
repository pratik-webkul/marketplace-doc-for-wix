# Project decisions

## 2026-12-22 · Wix Help Center baseline

- Maintain one shared sidebar list for the homepage and guide pages. Getting Started contains seven Wix guides. The short Overview and the existing detailed dashboard route serve different needs.
- Keep the homepage category filter, linked guide cards, Popular buttons, Video guides anchor and Admin/Seller shortcuts. Preserve mobile layouts, keyboard controls and light/dark theme support.
- Keep the selected six tutorials in the rotating carousel. The documentation has nine active placements of those six videos. Ten other tutorials were disabled in eleven locations, and an installation video was already commented out. Recount after edits. Some selected recordings mention Shopify, so verify platform fit before describing them as Wix walkthroughs.
- Preserve manual controls, five-second progress, previous and next previews, and pause during playback. Check the browser after editing the video array. A stray identifier previously caused a blank homepage.
- Previous checks included VitePress builds, generated guide links, video counts and local browser checks. Recheck timing and external playback after carousel changes.
- Codex maintains this project skill independently of the earlier Kilo skill. Keep only approved reusable knowledge and relevant project changes here. The local inventory captures source state, not a full edit history.

## 2026-12-22 · Codex maintenance

Added repository instructions and a development-only source inventory refresh. The documentation build passed, AGENTS.md was excluded from the rendered pages, and a simulated file event refreshed the test inventory. The inventory is a snapshot. Update these notes for durable decisions after reviewing the actual edits.

## 2026-12-22 · Header logo

Use public/image/webkul-marketplace.png as the header CSS mask. The theme brand color supplies teal in light mode and mint in dark mode, replacing the white backing. Preserve the original PNG and alt text. The documentation build passed.

## 2026-12-22 · Marketplace instructions

The second Getting Started link uses the instructions-for-marketplace route. It distinguishes the seller portal from admin access and covers the 13 Wix Sellers page steps. Keep store-specific seller and admin addresses, share links and embed code out of public docs. Use written steps or permanently redacted images. The build, guide headings, step counts and privacy checks passed.

## 2026-12-22 · New MVM sources

Use current Wix MVM evidence for setup procedures. The old Wix MVM guide is excluded. Domain Mapping is included in Pro. Wix DNS instructions are conditional on a confirmed CNAME target. The new MVM menu path and activation steps still require direct evidence. The build passed and the rendered seller-domain page contains no old guide link.

## 2026-12-22 · Separate seller domains

Cover both Wix and external DNS hosting for seller subdomains. Confirm separate-domain support with Webkul before changing DNS. The documentation build and both section anchors passed.

## 2026-12-22 Guide filename

Renamed the Getting Started guide to match Instructions for Marketplace and updated navigation and internal links. VitePress build passed. The VitePress head redirects old seller-urls bookmarks with or without .html and retains query strings and fragments. Chrome reproduced the local 404 before the fix and rendered the guide on both old paths and the new path afterward. Static hosting must serve the VitePress shell for the redirect to run.

## 2026-12-22 Instructions screenshot

Added the supplied CDN screenshot immediately before Find the seller URL to identify both fields. Verified the WebP loads, store identifiers are obscured, and Markdown placement is correct.
