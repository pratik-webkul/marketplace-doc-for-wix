# Help Center maintenance

Resolve project paths from the repository root. Treat the details below as the current design. Follow newer user instructions and preserve unrelated edits.

## Homepage and navigation

- The root `index.md` renders `.vitepress/theme/GuideHome.vue`. Keep the search field, Popular shortcuts, category filter, topic cards, video guides and Admin/Seller links usable on desktop and mobile.
- Keep Popular links for seller signup, adding products, payouts and Video guides. Check that the last link targets the carousel’s `#video-guides` anchor.
- Manage guide membership and order in `.vitepress/config.mjs` under the `/zenith/` sidebar. The homepage derives topics and counts from this list. Match group names in `GuideHome.vue` metadata when changing labels. Keep counts dynamic.
- Keep the topic and guide cards visually consistent, with two columns on desktop and one on narrow screens. Check category selection, the mobile selector and the All topics button.
- Use the [reference menu](https://marketplace-doc.webkul.com/zenith/introduction/) for grouping and interaction. Inspect the rendered menu after page load. Verify workflows with the new Wix MVM dashboard, current product evidence or user-provided steps. Exclude the old Webkul Wix MVM blog guide and legacy product listing screenshots as sources for new MVM workflows.
- Keep groups collapsible, with the active group open by default. Check the active link, breadcrumb and search results in `.vitepress/theme/Layout.vue`, `MenuSearch.vue` and `style.css`. Preserve existing URLs when changing labels.

## Getting Started

The first category is **Getting Started** on both the homepage and sidebar. Its seven current entries live under `zenith/introduction/` in this order.

| Guide | Source |
| --- | --- |
| Overview | index.md |
| Instructions for Marketplace | instructions-for-marketplace.md |
| Use a custom seller domain | seller-domain.md |
| Customize signup fields | signup-fields.md |
| Link to the seller portal | storefront-links.md |
| Test seller signup | test-signup.md |
| Explore the admin dashboard | overview.md |

Use one clear page title, task-based headings and numbered steps for procedures. Explain who performs each task and how to check the result. Link to related guides. Verify plan limits, settings and URLs before publishing. Keep the detailed dashboard page accessible through its existing overview URL.

## Video guides

- Read the current ordered `videos` array in `.vitepress/theme/VideoGuides.vue`. Each entry is a YouTube ID and display title. The current six topics are adding sellers, adding products, CSV uploads, orders, commissions and payouts. Preserve the user’s selection unless asked to change it.
- Changing the carousel and changing Markdown embeds are separate tasks. For an audit, compare unique YouTube IDs with total placements, excluding HTML comments from active counts. Check for repeated embeds across files, alternate URL formats and local video files.
- When asked to hide a video throughout the docs, comment out every targeted wrapper and its video-only heading or prompt. Preserve adjacent instructions and previously disabled content. Check the rendered result for empty headings and gaps.
- Some existing tutorials refer to Shopify. Check titles, descriptions and visible content when evaluating platform fit. Flag mismatches and avoid presenting unverified steps as Wix instructions.
- Keep the current video centered with both adjacent previews visible. On mobile, show the current video above the two previews. Preserve five-second rotation, progress, looping, previous/next, pause/resume, playback pause and reduced-motion behavior. If fewer than three videos remain, check for duplicate Vue keys and adapt the layout.

## Verification

1. Run `npm run docs:build` after changing site content or code. Verify changed links and active embeds in the generated pages without editing build output.
2. Reuse a running preview or start `npm run docs:dev`. Open the homepage and affected guides in a browser. Check for runtime errors even after a successful build.
3. For menu changes, compare the homepage and sidebar lists, test a direct page load and navigate between groups. For carousel changes, observe a full automatic transition, pause for longer than one interval and check playback and manual navigation.
4. Report the checks performed and any remaining limitations. Update skill guidance when requested. Routine website edits do not automatically update this skill.
