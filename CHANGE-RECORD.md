# Shopify-to-Wix Documentation Change Record

## Objective
Update Shopify-oriented wording to Wix-oriented wording in existing documentation.
No deletions, no file moves, no backup modifications.

## Rules
- Do not delete any files, folders, pages, images, or integrations.
- Do not modify backup, archived, or commented-out content.
- Do not perform Git operations or commits.
- Do not invent Wix URLs or API endpoints.
- Keep Shopify technical references (myshopify.com, Liquid, API endpoints, App Store URLs) unchanged; list them as unresolved.
- Preserve VitePress navigation, sidebar, redirects, and route structure.

## Batches
- Batch 1: zenith/introduction/index.md - Updated "Shopify" → "Wix" in intro heading and closing line
- Batch 2: zenith/introduction/overview.md - Updated ~50 instances: headings, image alt text, "Shopify Store" → "Wix Store"
- Batch 3: configuration/ files updated:
  - general-configration.md: image alt text, "admin's Shopify store" → "admin's Wix Store", demo link
  - analytics.md: headings, image alt text (×6), demo link
  - discount-configuration.md: demo link
  - 2-step-auth-configuration.md: demo link
  - minimum-purchase-amount.md: "Shopify store back end" → "Wix Store back end", "app for Shopify" → "app for Wix", "Shopify Cart page" → "Wix Cart page", demo link
  - minimum-purchase-quantity.md: "for Shopify" → "for Wix", link text "Marketplace for Shopify" → "Marketplace for Wix", demo link
  - invoice-configuration.md: "App for Shopify" → "App for Wix", demo link
  - label-translations.md: headings, image alt text (×4), demo link
  - seller-configuration.md: image alt text, "app for Shopify" → "app for Wix" (×2), demo link
  - shipping-calculator.md: "for Shopify" → "for Wix" (×3), image alt text (×2), demo link
  - Preserved technical references: shopify-custom-apps.md (Shopify API, dev.shopify.com URLs, Liquid), custom-fields.md (Liquid, metafields, Shopify backend), product-configration.md (Shopify sync, taxonomy, draft products)
- Batch 4: seller/ files updated:
  - seller-guide.md: "Shopify Store" → "Wix Store", "admin Shopify store" → "admin Wix store", demo link text
  - seller/index.md: title "Shopify Multivendor Marketplace" → "Wix Multivendor Marketplace"
  - seller-updates.md: image alt text, "app for Shopify" → "app for Wix" (×2), demo link text
  - advanced-seller-policy.md: "Shopify Multivendor Marketplace" → "Wix Multivendor Marketplace", "app for Shopify" → "app for Wix", demo link text
  - seller-terms-and-conditions.md: "on your Shopify store" → "on your Wix Store", demo link text
  - seller-notification.md: "app for Shopify" → "app for Wix", demo link text
  - seller-navigation.md: "Marketplace for Shopify" → "Marketplace for Wix", demo link text
  - seller-currencies.md: "app for Shopify" → "app for Wix", demo link text
  - seller-URL-customisation.md: "for Shopify" → "for Wix", demo link text
  - seller-profile-page-settings.md: demo link text
  - Preserved technical references: Shopify Liquid, Smart Collections, Shopify backend workflows, myshopify.com URLs, Shopify MetaObjects
- Batch 5: products/ files updated:
  - import-products.md: "Marketplace for Shopify" → "Marketplace for Wix" (link text), demo link text
  - multilevel-collection.md: "app for Shopify" → "app for Wix" (link text)
  - add-products.md: "app for Shopify" → "app for Wix", demo link text
  - product-policy.md: "app for Shopify" → "app for Wix", demo link text
  - dual-sync.md: "shopify products" → "Wix products", "Shopify Store" → "Wix Store", demo link text
  - amazon-s3-setup.md: "for Shopify" → "for Wix" (×3), demo link text
  - directory-listing.md: "App for Shopify" → "App for Wix", demo link text
  - handling-and-transaction-charges.md: "for Shopify" → "for Wix", demo link text
  - add-products-via-CSV.md: "app for Shopify" → "app for Wix", demo link text
  - digital-products.md: "for Shopify" → "for Wix" (×3), demo link text
  - transaction-charges.md: "for Shopify" → "for Wix", demo link text
  - collection-sync.md: "App for Shopify" → "App for Wix", "Shopify Store" → "Wix Store", demo link text
  - README.md: demo link text
  - products-updates.md: demo link text
  - Preserved technical references: Shopify backend workflows, myshopify.com URLs, Shopify CDN, Shopify Online Store 2.0, liquid files, Shopify sync/taxonomy/draft products
- Batch 6: payment/ files updated:
  - stripe.md: "app for Shopify" → "app for Wix", blog link text, demo link text
  - stripe-configuration.md: "for Shopify" → "for Wix", link text, demo link text
  - paypal.md: "for Shopify" → "for Wix" (link text), image alt text (×4), demo link text
  - seller-payment.md: "Shopify Multivendor Marketplace" → "Wix Multivendor Marketplace" (×2), "app for Shopify" → "app for Wix" (×2), demo link text
  - seller-membership-payment-methods.md: "for Shopify" → "for Wix" (link text), image alt text (×2), demo link text
  - razorpayx.md: "app for Shopify" → "app for Wix", demo link text
  - mollie-connect.md: demo link text (preserved Shopify-End Configuration, Shopify checkout references)
  - network-payout.md: "Shopify Multivendor Marketplace app" → "Wix Multivendor Marketplace app", demo link text
  - stripe-transfer.md: demo link text (preserved "on the Shopify end" references)
  - seller-payment-configuration.md: heading, link text, body text, demo link text
  - Preserved technical references: Shopify-End Configuration, Shopify checkout, Shopify Payment Page, Shopify store backend workflows, apps.shopify.com URLs
- Batch 7: order/ and commission/ files updated:
  - order-prepare-status.md: "for Shopify" → "for Wix" (link text), demo link text
  - order/partial-fulfillment.md: "for Shopify" → "for Wix" (link text), "from the Shopify store" → "from the Wix Store", demo link text
  - order/order-fulfillment.md: "for Shopify" → "for Wix" (×2), "from the Shopify store" → "from the Wix Store", demo link text
  - order/fraud-analysis.md: demo link text (preserved "Shopify's algorithms" technical reference)
  - commission/commission-type.md: "for Shopify" → "for Wix" (link text)
  - commission/overview.md: "Shopify Multivendor Marketplace App" → "Wix Multivendor Marketplace App", "for Shopify" → "for Wix" (link text)
- Batch 8: featured-app/ files updated:
  - overview.md: Extensive product naming updates: "Shopify Multivendor Marketplace" → "Wix Multivendor Marketplace" (×30+), "for Shopify" → "for Wix" in link text, demo link text
  - All featured-app subdirectories: Bulk sed replacement of "Click here to Schedule the demo of Multivendor marketplace App for Shopify" → "Click here to Schedule the demo of Multivendor marketplace App for Wix" (~50 files)
  - All featured-app subdirectories: Bulk sed replacement of "Link to check the demo of Multi-vendor Marketplace app for Shopify:" → "Link to check the demo of Multi-vendor Marketplace app for Wix:" (~7 shipping files)
  - Preserved technical references: Connector names (Shopify eBay/Magento/PrestaShop/Etsy/Amazon/BigCommerce/WooCommerce/Squarespace/Square/Linnworks/Soopos/Dytel/Subscription connectors), Shopify store plan requirements, help.shopify.com URLs, apps.shopify.com URLs, myshopify.com URLs, Shopify backend workflows
- Batch 9: marketplace-model directories updated:
  - hyperlocal-marketplace.md: demo link text
  - crowdfunding-marketplace.md: "for Shopify" → "for Wix" (heading + link text), demo link text
  - service-marketplace.md: demo link text
  - rental-marketplace.md: demo link text
  - appointment-&-booking-marketplace.md: demo link text
  - distributed-marketplace.md: image alt text "Distributed Marketplace Shopify" → "Distributed Marketplace Wix" (×4), demo link text
  - artist-marketplace.md: demo link text
  - print-on-demand-marketplace.md: demo link text
  - e-book-marketplace.md: demo link text
  - music-marketplace.md: demo link text
  - C2C-marketplace.md: demo link text
  - B2B-marketplace.md: demo link text
  - auction-marketplace.md: heading "for Shopify" → "for Wix", demo link text (preserved Shopify platform references)
  - freelancing-marketplace.md: demo link text
  - Dynamic Mockups: "for Shopify" → "for Wix" (product naming), demo link text
  - Booking Product: "app for Shopify" → "app for Wix" (product naming), demo link text (preserved Shopify booking app references, myshopify.com URLs)
  - digital-storage.md: "for Shopify" → "for Wix" (×3), demo link text
  - Preserved: Shopify booking app URLs, myshopify.com URLs, Shopify inventory policy references
- Batch 10: remaining miscellaneous files updated:
  - ask-a-question.md: "app for Shopify" → "app for Wix" (link text), heading "Shopify Multivendor Marketplace" → "Wix Multivendor Marketplace", demo link text (preserved Shopify customer accounts, myshopify.com URLs)
  - mail-configuration/google-oauth-smtp.md: "App For shopify" → "App For Wix" (link text), demo link text
  - mail-configuration/mail-smtp.md: "App for Shopify" → "App for Wix" (×2), demo link text
  - marketplace-shipping/postcode-shipping.md: "App for Shopify" → "App for Wix", demo link text (preserved help.shopify.com URLs)
  - marketplace-shipping/marketplace-shipping.md: demo link text (preserved Shopify backend, help.shopify.com URLs, blog URLs)
  - marketplace-shipping/country-wise-shipping.md: demo link text
  - marketplace-shipping/zone-wise-shipping.md: demo link text
  - marketplace-shipping/multiple-shipping.md: demo link text (preserved Shopify checkout, Shopify timeout references)
  - upgraded-features/upgraded-features.md: "Shopify Multivendor Marketplace" → "Wix Multivendor Marketplace", "app for Shopify" → "app for Wix" (×2), demo link text (preserved Shopify Private Apps, Shopify inventory sync, help.shopify.com URLs)
  - whitelisted-IPs/whitelisted-IPs.md: demo link text
  - subscription-plan/subscription-plan.md: "for Shopify" → "for Wix" (link text), demo link text (preserved Shopify subscription flow)

## Unresolved Items

### URLs Requiring Replacement (Shopify URLs kept as-is, need verified Wix equivalents)
1. https://apps.shopify.com/multi-vendor-marketplace (Shopify App Store listing)
2. https://store.webkul.com/Shopify-Multi-Vendor-Marketplace.html (Webkul store product page)
3. https://egsma.io/shopify-multivendor-marketplace/ (Demo URL)
4. https://help.shopify.com/... (Shopify help documentation links)
5. *.myshopify.com (Shopify store demo URLs)
6. https://www.shopify.com/?ref=webkul (Shopify homepage)
7. https://webkul.com/blog/shopify-* (Shopify-specific blog posts)
8. https://apps.shopify.com/crowd-funding (Shopify App Store - crowdfunding)
9. https://apps.shopify.com/wallet-management (Shopify App Store - wallet)
10. https://apps.shopify.com/product-auction (Shopify App Store - auction)

### APIs and Workflows Requiring Wix Verification
1. Shopify Private Apps API (replaced with Wix API equivalents needed)
2. Shopify MetaObjects (Wix equivalent needs verification)
3. Shopify Liquid templating language (Wix template system differs)
4. Shopify Smart Collections (Wix collections may differ)
5. Shopify Carrier-Calculated Shipping (Wix shipping profiles may differ)
6. Shopify Custom Apps creation workflow (Wix app creation differs)
7. Shopify App Store app integrations (Crowdfunding, Wallet Management, Product Auction, etc.)
8. Shopify customer accounts (Wix member accounts differ)
9. Shopify Metafields (Wix product options/fields differ)
10. Shopify inventory sync (Wix inventory management differs)

### Screenshots Requiring Wix Replacements
1. All screenshots showing Shopify admin panel (Shopify backend, Shopify store admin)
2. Shopify checkout screenshots
3. Shopify shipping configuration screenshots
4. Shopify product editor screenshots
5. Shopify customer account screenshots

### Features That May Want to Comment Out Manually
1. Connector files (14 Shopify-specific connector integrations - eBay, Magento, PrestaShop, Etsy, Amazon, BigCommerce, WooCommerce, Squarespace, Square, Linnworks, Soopos, Dytel, Subscription App, Seller Shopify Store)
2. Delivery Slot Management (Shopify App Store app)
3. Product Feed (Shopify XML import)
4. Shopify Custom Apps configuration
5. Shopify Private Apps creation
6. Shopify Liquid code blocks (wk-custom-meta-field.liquid, etc.)
7. Shopify MetaObjects configuration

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

### Intentionally Retained Shopify References
1. All Shopify URLs (apps.shopify.com, store.webkul.com/Shopify-Multi-Vendor-Marketplace.html, help.shopify.com, *.myshopify.com, webkul.com/blog/shopify-*)
2. Shopify connector names (Shopify eBay/Magento/Prestashop/Etsy/Amazon/BigCommerce/WooCommerce/Squarespace/Square/Linnworks/Soopos/Dytel/Subscription connectors)
3. Shopify technical references (Liquid, Metafields, MetaObjects, Private Apps, carrier-calculated shipping, Smart Collections)
4. Shopify backend workflow descriptions (Shopify admin panel, Shopify store backend)
5. Shopify App Store app names (Lightning Deals, Crowdfunding, Product Auction, etc.)
6. Shopify shipping carrier plan requirements
7. Backup files (seller-buyer-chat.md.backup, seller-buyer-chat.md.backup2)
8. Commented-out content sections
9. VitePress redirect scripts (index.md files)
10. Shopify-specific screenshots and image assets

