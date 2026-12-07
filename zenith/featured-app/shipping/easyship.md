---
title: EASYSHIP 
description: EASYSHIP 
date: 2025-07-18
author: Chirag Tyagi
---

# User Guide for Easyship

E-commerce has become an essential part of our lives. Easyship has led to an increase in demand for shipping services.

From groceries to clothes and electronics, we can purchase almost everything online.

However, shipping can be a complex and time-consuming process, especially for small and medium-sized e-commerce businesses.

Considering these traits, Webkul is here with a new feature app called Easyship in Multivendor Marketplace App.

**PLEASE NOTE-**

*   The Easyship feature app is available only with the Multivendor **MAX** **Plan**. Moreover, you need to enable the **[Shipping](This feature app is available only with the Multivendor **MAX** **Plan** ($100/month). Moreover, you need to enable the [**Shipping**](/zenith/featured-app/overview) add-on (free) from the ‘featured apps’ section of the app.
)** Add-on for FREE from the ‘Feature Apps’ section of the app.

*   Also, Access to Shipping requires your Shopify store to be on the plan that supports [**Real-Time Carrier-Calculated Shipping**.](https://help.shopify.com/en/manual/shipping/setting-up-and-managing-your-shipping/enabling-shipping-carriers)

 How to Enable Easyship in Multivendor Marketplace App?
----------------------
The Easyship feature app is available for both **Rate Calculation** and **Fulfillment**.

To activate this feature in your app, simply navigate to the "Feature Apps" section of the [Multivendor Marketplace](/zenith/introduction/) admin panel and activate it from there.

[![screenshot_1683278142630](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/11/featuredapps.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/11/featuredapps.webp)

After accessing the **"Feature Apps"** section, you will see a list of available feature apps. Scroll down to find the feature,

then click on the **Enable** button to activate it in your [multivendor marketplace app](/zenith/introduction/).

[![image-6-](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/easyship.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/easyship.webp)

After clicking on Enable button, you need to click on Agree button to proceed with approving the feature app's charges.


You can easily approve the charges by simply clicking on the "Approve" button in Shopify.


  
With the help of these steps, you can easily enable the Easyship feature within your [Multivendor Marketplace App](/zenith/introduction/).

 Configuration: Admin's End
---------------------
In order to activate this feature, the admin must follow these configuration steps:

1.  Navigate to Configuration >> Shipping Methods

[![screenshot_1683288910350](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/dashboardshippingmethods.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/dashboardshippingmethods.webp)

In this section, the admin can select Easyship as a shipping method by enabling it for the sellers to ship their goods.

[![screenshot-navin-sh-webkul-com-2023-05-05-17_51_18](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipone.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipone.webp)

Once enabled, you will get the option to configure the Easyship settings.

 Easyship Configuration
-----------------
Now, navigate to Configuration >> Admin Easyship Configuration. You need to configure the below-mentioned details as per your requirement and save them.

[![Admin-Easyship-Shipping-Configuration-Admin](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshiptwo.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshiptwo.webp)

**USAGE AS:** Configure how you want to use the Easyship shipping for the sellers. Either it’s for Fulfillment only or for Both(Shipping and fulfillment).

**ALLOW SELLER TO CONFIGURE THEIR OWN EASYSHIP ACCOUNT:** In case you select fulfillment, you can let sellers add their details & fulfill instead of yourself adding the details.

**Admin's End:**

[![image-21](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipthree.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipthree.webp)

**Seller's End:**

[![screenshot_from_2023_06_06_17_06_48-2-](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipfour.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipfour.webp)

[![screenshot_1686050793034](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipfive.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipfive.webp)

**EASYSHIP ACCESS TOKEN:** Here, you need to enter/paste the access token provided by Easyship.

For getting an access token from Easyship, please follow the below steps:

1.  Open your Easyship account, navigate to New Integration, and scroll down the page to the bottom.
2.  Click on API Integration.

[![image-7-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-7-1-1200x530.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-7-1-1200x530.png)

The below page will appear, from here copy the Access Token and paste it into the Easyship configuration(EASYSHIP ACCESS TOKEN).

**NOTE:** Make sure to select all the checkboxes of Scopes by editing it.

[![image-8-](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-8--1200x530.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-8--1200x530.png)

**SHIPPING LABEL COST BEARED BY:** Configure if the admin or the seller will bear the shipping cost.

**WEBHOOK REGISTER FOR EASYSHIP SHIPPING:** You need to add this webhook URL to your Easyship account to manage shipping labels and shipment status.

For doing this, follow the below steps:

1.  Go to your Easyship account
2.  Navigate to Webhooks
3.  Click on Add new webhook

[![image-10-2](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-10-2-1200x574.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-10-2-1200x574.png)

By clicking on add new webhook, the below popup page will appear, here you need to select-

*   shipment.label.created
*   shipment.tracking.status.changed

Add/paste the webhook URL in the given field, i.e., Webhook Endpoint URL and click on Create button.

[![image-9-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-9-1-1200x525.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-9-1-1200x525.png)

In this way, the webhook will get added to your Easyship account.

 Make **Shipping** **Address and Phone Number** Mandatory
----------------------------
To use this feature add-on, the admin needs to make the **Shipping** **address and phone number mandatory** at the time of **checkout**.

To do this, You need to go to Shopify Backend > Settings > Checkout > Under Form Options, make the Shipping address and phone number as **Required**.

[![demo-store-Checkout-Shopify-1200x597-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/demo-store-Checkout-Shopify-1200x597-1.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/demo-store-Checkout-Shopify-1200x597-1.png)

 Configuration: Seller's End
-----------------------
The sellers will also get the option to enable Easyship shipping from the **Shipping Configuration** menu of their seller panel.

[![image-12-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipsix.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipsix.webp)

The sellers can set the Easyship shipping as default option, and also can disable the shipping.

[![image-13-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipsix.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipsix.webp)

When adding or editing products, sellers have the option to select the desired shipping method.

[![image-18-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipseven.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/easyshipseven.webp)

**GLOBAL CONFIGURATION:-** In case, the sellers need to configure the shipping parcel details, this can be done from the Global Shipping Configuration.

Need to configure Width, height, length, girth, and weight.

**SHOPIFY STORE FRONTEND:-** After entering their information, the customer will be able to select a shipping method that has been configured in the backend.

[![image-14-2](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-14-2-1200x543.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-14-2-1200x543.png)

**FULFILLING THE ORDER:-** During the order fulfillment process, sellers have the option to select and review the shipping services and corresponding rates.

[![image-31](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-31-1200x410.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-31-1200x410.png)

While fulfilling the order, seller can also Cancel Fulfillment and Create Pickup Request.

[![image-15-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-15-1-1200x426.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-15-1-1200x426.png)

To create a pickup request for an order, follow these steps:

*   Open the order that you want to create a pickup request for.
*   Click on "Actions" next to the shipping method and below the tracking number.
*   Select "Create Pickup Request" from the dropdown menu.
*   A new popup titled "Create Easyship Pickup Request" will appear.
*   Click "Check Available Dates" and choose a suitable date and time.
*   Finally, click "Create Pickup Request" to complete the process.

[![image-16-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-16-1.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-16-1.png)

[![image-17-2](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-17-2.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/05/image-17-2.png)

In this way, sellers can easily create a pickup request.

To check other Shipping Services integrated with the App, [**Click Here**](/zenith/featured-app/overview.html#marketplace-shipping-feature-apps)!

Thank you for taking the time to read our blog. To stay up-to-date with our latest articles, please stay connected with us.
### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Wix ](https://egsma.io/shopify-multivendor-marketplace/)

