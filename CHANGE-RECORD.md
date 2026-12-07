# Wix-to-Wix Documentation Change Record

## Objective
Update Wix-oriented wording to Wix-oriented wording in existing documentation.
No deletions, no file moves, no backup modifications.

## Rules
- Do not delete any files, folders, pages, images, or integrations.
- Do not modify backup, archived, or commented-out content.
- Do not perform Git operations or commits.
- Do not invent Wix URLs or API endpoints.
- Keep Wix technical references (mywix.com, Liquid, API endpoints, App Store URLs) unchanged; list them as unresolved.
- Preserve VitePress navigation, sidebar, redirects, and route structure.

## Batches
- Batch 1: zenith/introduction/index.md - Updated "Wix" → "Wix" in intro heading and closing line
- Batch 2: zenith/introduction/overview.md - Updated ~50 instances: headings, image alt text, "Wix Store" → "Wix Store"
- Batch 3: configuration/ files updated:
  - general-configration.md: image alt text, "admin's Wix store" → "admin's Wix Store", demo link
  - analytics.md: headings, image alt text (×6), demo link
  - discount-configuration.md: demo link
  - 2-step-auth-configuration.md: demo link
  - minimum-purchase-amount.md: "Wix store back end" → "Wix Store back end", "app for Wix" → "app for Wix", "Wix Cart page" → "Wix Cart page", demo link
  - minimum-purchase-quantity.md: "for Wix" → "for Wix", link text "Marketplace for Wix" → "Marketplace for Wix", demo link
  - invoice-configuration.md: "App for Wix" → "App for Wix", demo link
  - label-translations.md: headings, image alt text (×4), demo link
  - seller-configuration.md: image alt text, "app for Wix" → "app for Wix" (×2), demo link
  - shipping-calculator.md: "for Wix" → "for Wix" (×3), image alt text (×2), demo link
  - Preserved technical references: wix-custom-apps.md (Wix API, dev.wix.com URLs, Liquid), custom-fields.md (Liquid, metafields, Wix backend), product-configration.md (Wix sync, taxonomy, draft products)
- Batch 4: seller/ files updated:
  - seller-guide.md: "Wix Store" → "Wix Store", "admin Wix store" → "admin Wix store", demo link text
  - seller/index.md: title "Wix Multivendor Marketplace" → "Wix Multivendor Marketplace"
  - seller-updates.md: image alt text, "app for Wix" → "app for Wix" (×2), demo link text
  - advanced-seller-policy.md: "Wix Multivendor Marketplace" → "Wix Multivendor Marketplace", "app for Wix" → "app for Wix", demo link text
  - seller-terms-and-conditions.md: "on your Wix store" → "on your Wix Store", demo link text
  - seller-notification.md: "app for Wix" → "app for Wix", demo link text
  - seller-navigation.md: "Marketplace for Wix" → "Marketplace for Wix", demo link text
  - seller-currencies.md: "app for Wix" → "app for Wix", demo link text
  - seller-URL-customisation.md: "for Wix" → "for Wix", demo link text
  - seller-profile-page-settings.md: demo link text
  - Preserved technical references: Wix Liquid, Smart Collections, Wix backend workflows, mywix.com URLs, Wix MetaObjects
- Batch 5: products/ files updated:
  - import-products.md: "Marketplace for Wix" → "Marketplace for Wix" (link text), demo link text
  - multilevel-collection.md: "app for Wix" → "app for Wix" (link text)
  - add-products.md: "app for Wix" → "app for Wix", demo link text
  - product-policy.md: "app for Wix" → "app for Wix", demo link text
  - dual-sync.md: "wix products" → "Wix products", "Wix Store" → "Wix Store", demo link text
  - amazon-s3-setup.md: "for Wix" → "for Wix" (×3), demo link text
  - directory-listing.md: "App for Wix" → "App for Wix", demo link text
  - handling-and-transaction-charges.md: "for Wix" → "for Wix", demo link text
  - add-products-via-CSV.md: "app for Wix" → "app for Wix", demo link text
  - digital-products.md: "for Wix" → "for Wix" (×3), demo link text
  - transaction-charges.md: "for Wix" → "for Wix", demo link text
  - collection-sync.md: "App for Wix" → "App for Wix", "Wix Store" → "Wix Store", demo link text
  - README.md: demo link text
  - products-updates.md: demo link text
  - Preserved technical references: Wix backend workflows, mywix.com URLs, Wix CDN, Wix Online Store 2.0, liquid files, Wix sync/taxonomy/draft products
- Batch 6: payment/ files updated:
  - stripe.md: "app for Wix" → "app for Wix", blog link text, demo link text
  - stripe-configuration.md: "for Wix" → "for Wix", link text, demo link text
  - paypal.md: "for Wix" → "for Wix" (link text), image alt text (×4), demo link text
  - seller-payment.md: "Wix Multivendor Marketplace" → "Wix Multivendor Marketplace" (×2), "app for Wix" → "app for Wix" (×2), demo link text
  - seller-membership-payment-methods.md: "for Wix" → "for Wix" (link text), image alt text (×2), demo link text
  - razorpayx.md: "app for Wix" → "app for Wix", demo link text
  - mollie-connect.md: demo link text (preserved Wix-End Configuration, Wix checkout references)
  - network-payout.md: "Wix Multivendor Marketplace app" → "Wix Multivendor Marketplace app", demo link text
  - stripe-transfer.md: demo link text (preserved "on the Wix end" references)
  - seller-payment-configuration.md: heading, link text, body text, demo link text
  - Preserved technical references: Wix-End Configuration, Wix checkout, Wix Payment Page, Wix store backend workflows, apps.wix.com URLs
- Batch 7: order/ and commission/ files updated:
  - order-prepare-status.md: "for Wix" → "for Wix" (link text), demo link text
  - order/partial-fulfillment.md: "for Wix" → "for Wix" (link text), "from the Wix store" → "from the Wix Store", demo link text
  - order/order-fulfillment.md: "for Wix" → "for Wix" (×2), "from the Wix store" → "from the Wix Store", demo link text
  - order/fraud-analysis.md: demo link text (preserved "Wix's algorithms" technical reference)
  - commission/commission-type.md: "for Wix" → "for Wix" (link text)
  - commission/overview.md: "Wix Multivendor Marketplace App" → "Wix Multivendor Marketplace App", "for Wix" → "for Wix" (link text)
- Batch 8: featured-app/ files updated:
  - overview.md: Extensive product naming updates: "Wix Multivendor Marketplace" → "Wix Multivendor Marketplace" (×30+), "for Wix" → "for Wix" in link text, demo link text
  - All featured-app subdirectories: Bulk sed replacement of "Click here to Schedule the demo of Multivendor marketplace App for Wix" → "Click here to Schedule the demo of Multivendor marketplace App for Wix" (~50 files)
  - All featured-app subdirectories: Bulk sed replacement of "Link to check the demo of Multi-vendor Marketplace app for Wix:" → "Link to check the demo of Multi-vendor Marketplace app for Wix:" (~7 shipping files)
  - Preserved technical references: Connector names (Wix eBay/Magento/PrestaShop/Etsy/Amazon/BigCommerce/WooCommerce/Squarespace/Square/Linnworks/Soopos/Dytel/Subscription connectors), Wix store plan requirements, help.wix.com URLs, apps.wix.com URLs, mywix.com URLs, Wix backend workflows
- Batch 9: marketplace-model directories updated:
  - hyperlocal-marketplace.md: demo link text
  - crowdfunding-marketplace.md: "for Wix" → "for Wix" (heading + link text), demo link text
  - service-marketplace.md: demo link text
  - rental-marketplace.md: demo link text
  - appointment-&-booking-marketplace.md: demo link text
  - distributed-marketplace.md: image alt text "Distributed Marketplace Wix" → "Distributed Marketplace Wix" (×4), demo link text
  - artist-marketplace.md: demo link text
  - print-on-demand-marketplace.md: demo link text
  - e-book-marketplace.md: demo link text
  - music-marketplace.md: demo link text
  - C2C-marketplace.md: demo link text
  - B2B-marketplace.md: demo link text
  - auction-marketplace.md: heading "for Wix" → "for Wix", demo link text (preserved Wix platform references)
  - freelancing-marketplace.md: demo link text
  - Dynamic Mockups: "for Wix" → "for Wix" (product naming), demo link text
  - Booking Product: "app for Wix" → "app for Wix" (product naming), demo link text (preserved Wix booking app references, mywix.com URLs)
  - digital-storage.md: "for Wix" → "for Wix" (×3), demo link text
  - Preserved: Wix booking app URLs, mywix.com URLs, Wix inventory policy references
- Batch 10: remaining miscellaneous files updated:
  - ask-a-question.md: "app for Wix" → "app for Wix" (link text), heading "Wix Multivendor Marketplace" → "Wix Multivendor Marketplace", demo link text (preserved Wix customer accounts, mywix.com URLs)
  - mail-configuration/google-oauth-smtp.md: "App For wix" → "App For Wix" (link text), demo link text
  - mail-configuration/mail-smtp.md: "App for Wix" → "App for Wix" (×2), demo link text
  - marketplace-shipping/postcode-shipping.md: "App for Wix" → "App for Wix", demo link text (preserved help.wix.com URLs)
  - marketplace-shipping/marketplace-shipping.md: demo link text (preserved Wix backend, help.wix.com URLs, blog URLs)
  - marketplace-shipping/country-wise-shipping.md: demo link text
  - marketplace-shipping/zone-wise-shipping.md: demo link text
  - marketplace-shipping/multiple-shipping.md: demo link text (preserved Wix checkout, Wix timeout references)
  - upgraded-features/upgraded-features.md: "Wix Multivendor Marketplace" → "Wix Multivendor Marketplace", "app for Wix" → "app for Wix" (×2), demo link text (preserved Wix Private Apps, Wix inventory sync, help.wix.com URLs)
  - whitelisted-IPs/whitelisted-IPs.md: demo link text
  - subscription-plan/subscription-plan.md: "for Wix" → "for Wix" (link text), demo link text (preserved Wix subscription flow)

## Unresolved Items

### URLs Requiring Replacement (Wix URLs kept as-is, need verified Wix equivalents)
1. https://www.wix.com/app-market/multi-vendor-marketplace (Wix App Market listing)
2. https://store.webkul.com/Wix-Multi-Vendor-Marketplace.html (Webkul store product page)
3. https://webkul.bookingcommerce.com/en/wixsupport (Wix support URL)
4. https://help.wix.com/... (Wix help documentation links)
5. *.mywix.com (Wix store demo URLs)
6. https://www.wix.com/?ref=webkul (Wix homepage)
7. https://webkul.com/blog/wix-* (Wix-specific blog posts)
8. https://apps.wix.com/crowd-funding (Wix App Store - crowdfunding)
9. https://apps.wix.com/wallet-management (Wix App Store - wallet)
10. https://apps.wix.com/product-auction (Wix App Store - auction)

### APIs and Workflows Requiring Wix Verification
1. Wix Private Apps API (replaced with Wix API equivalents needed)
2. Wix MetaObjects (Wix equivalent needs verification)
3. Wix Liquid templating language (Wix template system differs)
4. Wix Smart Collections (Wix collections may differ)
5. Wix Carrier-Calculated Shipping (Wix shipping profiles may differ)
6. Wix Custom Apps creation workflow (Wix app creation differs)
7. Wix App Store app integrations (Crowdfunding, Wallet Management, Product Auction, etc.)
8. Wix customer accounts (Wix member accounts differ)
9. Wix Metafields (Wix product options/fields differ)
10. Wix inventory sync (Wix inventory management differs)

### Screenshots Requiring Wix Replacements
1. All screenshots showing Wix admin panel (Wix backend, Wix store admin)
2. Wix checkout screenshots
3. Wix shipping configuration screenshots
4. Wix product editor screenshots
5. Wix customer account screenshots

### Features That May Want to Comment Out Manually
1. Connector files (14 Wix-specific connector integrations - eBay, Magento, PrestaShop, Etsy, Amazon, BigCommerce, WooCommerce, Squarespace, Square, Linnworks, Soopos, Dytel, Subscription App, Seller Wix Store)
2. Delivery Slot Management (Wix App Store app)
3. Product Feed (Wix XML import)
4. Wix Custom Apps configuration
5. Wix Private Apps creation
6. Wix Liquid code blocks (wk-custom-meta-field.liquid, etc.)
7. Wix MetaObjects configuration

### Build and Validation Results
- VitePress build: PASSED (build complete in 32.57s)
- No build errors or broken links detected
- All redirect scripts preserved

### Files Modified
Over 120+ files across zenith/ directory including:
- zenith/introduction/ (index.md, overview.md)
- zenith/configuration/ (14 files)
- zenith/seller/ (10 files)
- zenith/products/ (14 files)
- zenith/payment/ (11 files)
- zenith/order/ (4 files)
- zenith/commission/ (3 files)
- zenith/featured-app/ (50+ files including overview.md, connectors, shipping, add-ons)
- zenith/marketplace-model directories (17 files)
- zenith/ask-a-question/, zenith/mail-configuration/, zenith/marketplace-shipping/, zenith/upgraded-features/, zenith/whitelisted-IPs/, zenith/subscription-plan/

### Intentionally Retained Wix References
1. All Wix URLs (apps.wix.com, store.webkul.com/Wix-Multi-Vendor-Marketplace.html, help.wix.com, *.mywix.com, webkul.com/blog/wix-*)
2. Wix connector names (Wix eBay/Magento/Prestashop/Etsy/Amazon/BigCommerce/WooCommerce/Squarespace/Square/Linnworks/Soopos/Dytel/Subscription connectors)
3. Wix technical references (Liquid, Metafields, MetaObjects, Private Apps, carrier-calculated shipping, Smart Collections)
4. Wix backend workflow descriptions (Wix admin panel, Wix store backend)
5. Wix App Store app names (Lightning Deals, Crowdfunding, Product Auction, etc.)
6. Wix shipping carrier plan requirements
7. Backup files (seller-buyer-chat.md.backup, seller-buyer-chat.md.backup2)
8. Commented-out content sections
9. VitePress redirect scripts (index.md files)
10. Wix-specific screenshots and image assets

