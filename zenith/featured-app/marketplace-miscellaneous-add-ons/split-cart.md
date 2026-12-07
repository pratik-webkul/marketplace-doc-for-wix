---
title: SPLIT CART
description: SPLIT CART
date: 2025-07-25
author: Chirag Tyagi
---

# User Guide for Split Cart

Multivendor Marketplace module has come up with a feature app named **Split Cart.** It helps your buyers to have split carts during the checkout process.

This means that when the buyers will add multiple seller's products to their cart, their cart will get split vendor-wise i.e. each cart will have a separate seller's products.

Thus, buyers will have different products from various sellers in their cart but only one cart having single seller's products will be validated at a time during checkout.

With this feature, the admin will have an easily manageable order process and thus, can have the separate orders of each seller's products.

You can get the Split Cart feature app simply by paying an amount of $15 USD per month over and above your current multivendor plan.

 Additional Features
------------------
*   Admin can enable/disable the Split Cart feature on his/her store.
*   There will be separate orders for each seller's products.
*   Moreover, the admin will have the orders in an organized manner.
*   Easy to manage orders.
*   Allow sellers to create discounts for their customers.
*   Split Cart now **supports product properties**.
*   Supports the [minimum purchase quantity feature](/zenith/configuration/minimum-purchase-quantity).

[![cart page](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Screenshot-85-2-1200x427.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Screenshot-85-2-1200x427.png)

*   Split Cart is now compatible with the [slot pricing feature](/zenith/featured-app/marketplace-product-add-ons/slot-pricing) app.
*   Also, the split cart feature works with the [minimum purchase amount on orders](/zenith/configuration/minimum-purchase-amount).
*   You can now use **Split Cart+Store Pickup+Minimum Purchase Amount**.
*   We have added a limit of 500 line items per seller, allowing customers to check out with up to 499 items from a single seller per cart.

Check the below video of Split Cart feature app:


> Please note that this split process will not work in case of Ajax (Drawer) cart.

 How to Activate this Feature App?
-------------------
To enable this feature app, You need to visit the "Feature Apps" section of the Multivendor admin panel. There, You can search for the Split Cart Feature App.

Once you get this feature, you need to click on the "Enable" button to activate this feature in Multivendor app.

[![Screenshot-90](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/splitcart.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/splitcart.webp)

Once you approve the charge for this app, the feature will be installed in your Multivendor Marketplace app.

 Admin Panel
--------------
As soon as the admin installs this feature app, the next step is to enable the Split Cart functionality on their store.

After that, they also need to add an additional script from the Shopify backend to complete the setup.

[![Split cart configuration](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/configsplitcart.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/configsplitcart.webp)

Admin will get the the "Split Cart" tab in "**Split Cart Configuration**" section of Multivendor App.

Follow the steps to enable/disable this tab:

Multivendor Admin Panel>>**Configuration** Menu>>Go to **Split Cart Configuration** from drop-down menu>>**Enable/Disable** the Split Cart on your store.

Once You enable the Split Cart Tab on your store, Your buyers will have the split carts at the time of checkout i.e

Cart will be split in such a way that there will be "one seller's products in one cart".

Each cart will be validated separately for each seller's products.

[![Split cart feature ](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/enableconfiginstructwtn.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/enableconfiginstructwtn.webp)

> **Split Cart supports product properties in the App.**

In the Split Cart configuration menu of the app, you will get the option to enable the product properties configuration.

[![Add Product properties](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/propertiesfororder.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/propertiesfororder.webp)

To make this functionality work for the buyers at the time of order processing, the admin needs to add an additional script from Shopify Backend.

Follow the process below:
-------------------------

Multivendor Admin Panel>>**Configuration** Menu>>Go to **Instruction for Marketplace** from drop-down menu>>Scroll down to get the additional script>>Copy the code.

Do refer below screenshot:

[![Instruction for Marketplace](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/codepaste.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/codepaste.webp)

 New Checkout Process
---------------
If you're using the new checkout page and, as a result, want to enable the split cart functionality, then follow these simple steps below.

Firstly, you need to paste this code {% include 'wk-splitcart' %} in the theme.liquid. Once you've added the code, the next step is to generate the attached file.

[![New Checkout Process](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/liquidfile.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/liquidfile.webp)

Follow the below path to add the code:

[![Split Cart4](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/12/Demo-Store-Settings-Shopify.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/12/Demo-Store-Settings-Shopify.png)

Go to **Settings** (Shopify Backend)  
Click on **Checkout**.

Now, Scroll down to the bottom and visit the "**Order Processing"** section.

Paste the "**Additional Script**" and SAVE the details.

[![Split Cart 5](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/12/Demo-Store-Checkout-Shopify.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/12/Demo-Store-Checkout-Shopify.png)

Once you add the additional script from Shopify backend, buyers will see the changes in the checkout process.

 <!-- Discount Feature
------------
> **NEW FEATURE**  
> You can now allow your sellers to create discounts on products or overall order for their customers.

As soon as you install the split cart feature tab, a discount feature tab gets enabled.

With this feature, you can allow sellers to create discounts on products or orders for their customers.

[![Configuration-_-Admin-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/08/Configuration-_-Admin-1.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/08/Configuration-_-Admin-1.png)

Once enabled, the sellers will get the option to create discounts at their respective seller panel of the multi-vendor app.

Know more about the [Split Cart Discount Feature](https://webkul.com/blog/split-cart-discount-feature-in-multi-vendor-marketplace-for-shopify/) -->

 Buyer End
-------------
When the buyer adds multiple seller's products to the cart, the cart gets split and has each seller's products in a separate cart.

Thus, the buyer will choose a cart at a time and proceed further for checkout.

**Please Note:-** Only one cart will be validated at a time.

#### Translation

In case you want to change the translation of the cart page, you can do it by editing the “**wk-cart.liquid**” in your Shopify theme files.

[![Split Cart Buyer End](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/12/Your-Shopping-Cart-–-online-dev.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/12/Your-Shopping-Cart-–-online-dev.png)

In this way, your buyers can have different carts of different seller's products at the time of checkout.  
This is all about the Multivendor Marketplace **Split Cart** Feature app.
<!-- 
**NEW UPDATE:-** 

Merchant can allow the sellers to add discounts to selected products or overall order using Multi-vendor Split Cart feature app.

Thus, customers will get discounts on products.

[Explore](https://webkul.com/blog/split-cart-discount-feature-in-multi-vendor-marketplace-for-shopify/)! -->

 Allow Store Pick Up on Cart
-----------------
**SPLIT CART+ STORE PICKUP**

You might have used the [Store Pickup](https://webkul.com/blog/shopify-multivendor-marketplace-store-pickup/) feature in the multivendor app on your store to let customers pick up their orders from the seller’s store.

Now, you can use this feature with the split cart. This means that you can now display the store pickup & delivery option on the cart page(split vendor-wise).

Just **enable the Store Pickup on cart** and let customers choose an address to pick up the item on the cart page.

[![Screenshot-88](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/splitcartstorepickup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/splitcartstorepickup.webp)

**MARK**:- In case you enable this option "Allow Store Pickup on Cart" for your sellers, your sellers need to configure the store pickup option for **"ALL PRODUCTS"**

From the Split cart configuration menu of their seller panel.

As shown in the below screenshot:

[![all products](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/configallproduct.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/configallproduct.webp)

Once you enable this feature for the first time, you will be asked to back up your files to avoid any data loss (**FOR OLD USERS** **ONLY**).

[![Configuration-Admin-4-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Configuration-Admin-4-1-1200x627.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Configuration-Admin-4-1-1200x627.png)

**Note**:- Make sure both the feature apps (Store Pickup & Split Cart) are enabled.

**Front End: Cart Page**

[![Your-Shopping-Cart-–-tarang-shop2](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Your-Shopping-Cart-%E2%80%93-tarang-shop2-1200x627.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Your-Shopping-Cart-%E2%80%93-tarang-shop2-1200x627.png)

Thus, the inventory will be managed from the selected location.

In case the quantity is not available on the customer's selected location then, he/she will not be able to proceed to checkout. And this will show an error something like this:

[![Screenshot-by-Lightshot](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Screenshot-by-Lightshot-1200x527.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Screenshot-by-Lightshot-1200x527.png)

This is all about the **Split Cart+ Store Pickup f**eature.

 Split Cart with Minimum Purchase Quantity
---------------------------
The split cart feature is now compatible with the minimum purchase quantity feature in the app.

Thus, you can set the minimum quantity on products that a customer needs to buy/order to make the purchase successful.

In order to display this, you need to add the below-given code to the **wk\_cart.liquid** template file:-
```liquid
     <span {% if item.product.tags contains 'wk_slot' and customer != empty and customer.tags contains 'VIP' or customer.tags contains 'Gold' or customer.tags contains 'VVIP'%} id='qty_{{item.variant_id}}'{% endif %} >  <!--Your existing input field --> </span> 
```
After adding the codes, this will be the visibility of the cart page:-

[![cart page](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Screenshot-85-2-1200x427.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/12/Screenshot-85-2-1200x427.png)

The customer will be able to proceed to checkout only if the product quantity value satisfies.

 Minimum Purchase Amount with Split Cart
--------------------
The split cart feature is now compatible with the minimum purchase amount on order feature in the app.

So, using the split cart feature app, you can now restrict customer’s purchases by setting up a minimum order value.

**Case 1:** If the cart amount is less than the Minimum Purchase Amount even for a single seller whose products are added to the shopping cart.  
**FAILED TO CHECK OUT**

[![Your-Shopping-Cart-–-Demo-Store-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2020/01/Your-Shopping-Cart-%E2%80%93-Demo-Store-1-1200x1010.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2020/01/Your-Shopping-Cart-%E2%80%93-Demo-Store-1-1200x1010.png)

**Case 2**: If the cart amount is greater than the Minimum Purchase Amount set by all the sellers whose products are added to the shopping cart.  
**CHECK OUT** **SUCCESSFULLY**

[![Your-Shopping-Cart-–-Demo-Store-2](https://cdnblog.webkul.com/blog/wp-content/uploads/2020/01/Your-Shopping-Cart-%E2%80%93-Demo-Store-2-1200x1000.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2020/01/Your-Shopping-Cart-%E2%80%93-Demo-Store-2-1200x1000.png)

### Demo

**You can refer below given link to check the Demo of Split Cart Feature App:**

[https://wk-split-cart-demo.myshopify.com/pages/split-cart-vendor-wise](https://wk-split-cart-demo.myshopify.com/pages/split-cart-vendor-wise)

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Wix ](https://egsma.io/shopify-multivendor-marketplace/)

