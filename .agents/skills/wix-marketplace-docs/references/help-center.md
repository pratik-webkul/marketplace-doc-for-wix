# Help Center maintenance

Resolve project paths from the repository root. Treat the details below as the current design. Follow newer user instructions and preserve unrelated edits.

## Homepage and navigation

- The root `index.md` renders `.vitepress/theme/GuideHome.vue`. Keep the search field, Popular shortcuts, category filter, topic cards and Admin/Seller links usable on desktop and mobile.
- Keep Popular links for seller signup, adding products, payouts and Video guides.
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

GuideHome.vue renders VideoGuides.vue between the directory and role shortcuts. Keep the Popular link targeting #video-guides.

- Add homepage videos only in the ordered `guides` array in `.vitepress/theme/videos.mjs`. Supply `id` (an 11-character ID or YouTube watch, share, Shorts, live or embed URL), `title` and a short English `description`. Verify the normalized ID appears once. Invalid links are skipped and the first occurrence wins. Preserve the six selections unless asked to change them.
- Use one lazy youtube-nocookie.com iframe for the active video without autoplay. Keep it outside the keyed Vue TransitionGroup so old players disappear immediately. Use hqdefault.jpg thumbnails and derive external URLs from normalized IDs.
- Changing the carousel and changing Markdown embeds are separate tasks. For an audit, compare unique YouTube IDs with total placements, excluding HTML comments from active counts. Check for repeated embeds across files, alternate URL formats and local video files.
- When asked to hide a video throughout the docs, comment out every targeted wrapper and its video-only heading or prompt. Preserve adjacent instructions and previously disabled content. Check the rendered result for empty headings and gaps.
- Some existing tutorials refer to Shopify. Check titles, descriptions and visible content when evaluating platform fit. Flag mismatches and avoid presenting unverified steps as Wix instructions.
- Keep desktop center and side widths at 62% and 37%. Below 760px use 76% and 24% and hide side titles. Preserve 580ms Coverflow transitions, 5s circular rotation, keyboard and player hover pauses, hidden-tab handling, manual controls and reduced motion. Test the production build with a freshly started preview after rebuilding to avoid stale asset references.
- The progress line below the player drives rotation through animationend. Pause its animation with the slideshow, resume from elapsed time and reset on navigation. Keep a single timing source.

## Verification

1. Run `npm run docs:build` after changing site content or code. Verify changed links and active embeds in the generated pages without editing build output.
2. Reuse a running preview or start `npm run docs:dev`. Open the homepage and affected guides in a browser. Check for runtime errors even after a successful build.
3. For menu changes, compare the homepage and sidebar lists, test a direct page load and navigate between groups. For carousel changes, observe a full automatic transition, pause for longer than one interval and check playback and manual navigation.
4. Report the checks performed and any remaining limitations. Update skill guidance when requested. Routine website edits do not automatically update this skill.
