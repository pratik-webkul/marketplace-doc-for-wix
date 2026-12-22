---
title: Use a custom seller domain
description: Prepare a seller subdomain, add the DNS record at Wix or another provider and test the seller portal before sharing it.
---

# Use a custom seller domain

**Domain Mapping** is included in the [Pro plan](https://www.wix.com/app-market/multi-vendor-marketplace). It lets you use a branded address such as `sellers.example.com` for your seller portal. If you prefer the [default seller URL](./instructions-for-marketplace#find-the-seller-url), you can skip this guide.

## Confirm the mapping details

1. Choose an unused subdomain on a domain you control. If your store runs on `example.com`, you could use `sellers.example.com`. To use a separate domain such as `example.org`, ask Webkul to confirm that your account can map `sellers.example.org` before changing DNS.
2. Check the setup instructions for your current marketplace account. Before editing DNS, confirm the **record type**, **target hostname** and any verification steps required to activate the subdomain. If those details are missing, [contact Webkul Support](https://webkul.uvdesk.com/en/customer/create-ticket/) with your proposed subdomain and ask for the mapping instructions for the current Wix app.

::: warning
The **Public URL** section under **Configuration → Instructions For Marketplace** lists addresses for accessing the seller and admin portals. Use only the DNS target confirmed for your store. Do not assume either portal address is the target.
:::

## Where should you change DNS?

Use the DNS provider for the **seller address**. For example, if your store is on `example.com` and the approved seller address is `sellers.example.org`, edit the records for **`example.org`**. Leave `example.com` unchanged.

- If the selected domain uses Wix name servers, [manage the record in Wix](#add-a-cname-record-in-wix), even if you bought the domain elsewhere.
- If another provider manages its DNS, [add the record there](#add-a-cname-record-at-another-provider). This includes domains connected to Wix by [pointing](https://support.wix.com/en/article/pointing-vs-name-servers-domain-connection-methods).

Use only one of the following procedures, and only if Webkul specifies a **CNAME** for your subdomain. To use a bare domain such as `example.org` without a prefix, confirm support and the required records with Webkul and your DNS provider first.

## Add a CNAME record in Wix

1. Open [Domains](https://manage.wix.com/account/domains) in your Wix account.
2. Next to the domain you chose for the seller portal, open **Domain Actions → Manage DNS Records**.
3. Under **CNAME (Aliases)**, select **+ Add Record**. If prompted, select **Got it**.
4. Fill in the two fields below.

   | Field | What to enter |
   | --- | --- |
   | **Host Name** | The subdomain prefix, such as `sellers` if Wix already shows `.example.com` beside the field. |
   | **Value** | The confirmed target hostname for your marketplace, without `https://` or a page path. |

5. Check that the resulting name matches your chosen subdomain. Select **Save** and confirm **Save Changes**.

If the host name is already in use, check what it serves before changing it. Leave your main store and `www` records unchanged. See [Wix’s CNAME instructions](https://support.wix.com/en/article/adding-or-updating-cname-records-in-your-wix-account) for screenshots.

## Add a CNAME record at another provider

1. Sign in to the account that manages DNS for the selected domain. Open its **DNS records** or **Manage DNS** page.
2. Check whether the seller hostname already has a record. If it does, confirm what uses it before making changes.
3. Choose **Add record** and enter the following details. Field names vary by provider.

   | Field | What to enter for `sellers.example.org` |
   | --- | --- |
   | Type | `CNAME` |
   | Host or Name | `sellers` if the provider appends `.example.org`. Otherwise enter `sellers.example.org`. |
   | Target, Value or Points to | The exact hostname Webkul confirmed for your store. Omit `https://` and any path. |
   | TTL | Keep the provider’s default unless instructed otherwise. |

4. Save the record. Check that the saved name reads `sellers.example.org` and the domain suffix appears only once.

For a provider-specific example, see [GoDaddy’s CNAME instructions](https://www.godaddy.com/help/add-a-cname-record-19236).

## Verify the seller portal

1. Complete any activation steps provided for your marketplace account. Allow time for the DNS change to take effect.
2. Open the new address over HTTPS in a private window. Check that the seller portal loads without a certificate warning.
3. [Test seller signup](./test-signup) and sign in with an existing seller account using the new address.
4. Once both checks pass, update your [seller portal link](./storefront-links) and invitation templates.

If the address opens the wrong page or shows a certificate warning, keep using the default seller URL. Recheck the host and target, then confirm the mapping status with Webkul Support.
