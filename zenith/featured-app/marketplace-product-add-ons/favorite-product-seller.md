---
title: FAVORITE PRODUCT|SELLER
description: FAVORITE PRODUCT|SELLER
date: 2025-08-04
author: Chirag Tyagi
---

# User Guide for Favorite Product|seller

Here's presenting an additional feature in our [Multivendor Marketplace](/zenith/introduction/) app for Wix: Favorite Product/Seller through which customer gets an option to like products as well as sellers.

 FEATURES
----------------
*   Admin can see the list of all the sellers liked by customers in the "sellers" section of the app.
*   Admin can see the list of all the products liked by customers in the "Products" section of the app.
*   Sellers can too see the list of all the customers who liked their profile page in the "Liked customer" section of their account in a multivendor marketplace app.
*   Customers can see the list of their Favorite Products and Sellers from "My Account" section of their Shopify store
*   Customers will also receive the email notification for their favorite seller whenever they will add any new products or make any changes in the existing products. They can also see the "number of likes" on their favorite products as well as on their favorite sellers.

 ACTIVATION IN NEW THEME
----------------------
Firstly visit the "Feature Apps" section by clicking the (...) three dots in the main menu of your app.

Now Enable the " Favorite Product/Seller" Feature.

[![Favorite Product/Seller](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/faveproduct.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/11/faveproduct.webp)

Once you will click on the "Enable button" then you need to agree on an additional charge of USD 10 per month which are over and above your current multivendor marketplace plan.


 FRONT END DISPLAY IN NEW THEME
---------------
Now To display the Favorite button on the "Seller profile page", "Products Page" and on Customer's account page,

You need to copy the below-given codes and paste it in the respective .liquid files of your Shopify store.

Copy the below code and paste it into the 'product.liquid' template to display the "Favorite button" on Seller Products.
```liquid
<div class="wk\_like\_btn" style="cursor:pointer; display:none; padding:5px; clear:both;"><a><i class="fa fa-heart-o" id="wk\_icon" data-like="" data-total\_count="" aria-hidden="true"></i></a><input type="hidden" class="customerid" value="{{ customer.id }}"><input type="hidden" class="productid" value="{{ product.id }}" data-vid=""></div>>
```
Copy the below code and paste it into the 'customers/account.liquid' template to display Favorite button on the customer account page
```liquid
<div id="wk-customer-likes" style="clear: both!important; margin:10px 0!important;"><input id="wk-customer-id" type ="hidden" value="{{ customer.id }}"></div>
```
Paste the below code into page.mp\_seller\_profile.liquid template to display the favorite button on the seller profile page.
```liquid
<input type="hidden" class="customerid" id="customerid" value="{{customer.id}}">Favorite Product/Seller  
```
Paste the following code into the 'product.liquid' template -> just next to select call back function
```liquid
$('.productid').attr('data-vid',variant.id)
```
Copy following code and paste into main-product.liquid template to display the "favorite" seller button on seller products.
```liquid
    <div class="mp-mrgn-btm-5 hidden" id="wk-seller-like-block"> <button class="btn button-primary" id="wk-seller-like-btn"><span class="fa fa-thumbs-up"></span> <span id="wk-like-text" data-total-like="" data-total-count ="" data-like=""></span> <span id="wk-like-count"></span></button> <input type="hidden" id="wk-like-label" data-label-like = "Shop Like"> <input type="hidden" id="wk-liked-label" data-label-liked = "Liked"> </div>
```
Copy following code and paste into main-collection-product-grid.liquid template to display the "favorite" seller button on seller collection.
```liquid
    <div class="page-width hidden" id="wk-seller-like-block"><button class="btn button-primary" id="wk-seller-like-btn"><span class="fa fa-thumbs-up"></span><span id="wk-like-text" data-total-like="" data-total-count="" data-like=""></span><span id="wk-like-count"></span></button><input type="hidden" id="wk-like-label" data-label-like="Shop Like"><input type="hidden" id="wk-liked-label" data-label-liked="Liked"><input type="hidden" class="customerid" value="{{ customer.id}}"></div>
```
 FRONT END VIEW
---------------
Customers can like the product on the seller products page and can also view the number of likes on that product.

[![Favorite Product/Seller](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/03/5-15.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/03/5-15.png)

Customers can like the seller from the "seller profile page".

Favorite Product/Seller

Customers can like the sellers' shop on the Seller's Product Page.

[![screenshot_1696412812784](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/10/screenshot_1696412812784.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/10/screenshot_1696412812784.png)

Customers can also like the sellers' shop on the Seller's Collection Page.

[![screenshot_1696412954887](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/10/screenshot_1696412954887.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2023/10/screenshot_1696412954887.png)

Customers can also see the list of his/her liked products and liked sellers from the "My Account" section of the Shopify store.

[![Favorite Product/Seller](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/03/e-2.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2018/03/e-2.png)

 ADMIN END
-------------
Admin can see the list of all the sellers liked by customers in the multivendor marketplace app.

Sellers >> favorite sellers >> here you can see the list of all sellers liked by customers as well as the number of likes that sellers received from customers.

[![Favorite Product/Seller](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/favsfr.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/favsfr.webp)

Admin can see the list of all the products liked by customers in the multivendor marketplace app.

[![Favorite Product/Seller](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/favsthr.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/favsthr.webp)


 SELLER END
-------------
The seller can too view the number of customers who liked their profile page from their account in the Multivendor marketplace app.

Profile>> Liked customer >> Here you can see the list of customers who liked your profile page

[![Favorite Product/Seller](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/favsfv.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/12/favsfv.webp)

## Discount Code Mail for Your Favorite Product or Seller

We have added a new feature that sends email notifications with discount codes based on customer favorites.

If a customer has marked a seller as a favorite, they will receive an email notification whenever that seller creates any type of discount, along with the discount code.

[![image](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/sellerfav.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/sellerfav.webp)

If a customer has marked a product as a favorite, they will receive an email notification whenever a discount is created for that specific product.

[![image](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/produfav.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/01/produfav.webp)

 Favorite Product / Seller Notification Feature
---------------------
We’ve added a new configuration for the **Favorite Product/Seller** feature.

When enabled:

- **Sellers can manually notify customers** about product updates by adding a **custom note**
- If the configuration is **disabled**, customers will **automatically receive notifications** for all updates

This gives the admin flexibility to control how notifications are handled across the marketplace.


### Configuration Path

To enable this feature, go to:

**Multivendor Admin Panel → Configuration → General Configuration**

![Favorite Product Configuration](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/04/favproduct.webp)


### How It Works

Once the setting is enabled:

1. Sellers will see an option on the **Product Edit Page**
2. Navigate to **More Actions → Notify to Customer**
3. Click on this option to proceed
4. Add a **custom note** for the notification
5. Send the notification to customers who have marked the product as favorite

![Notify Customers with Custom Note](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/04/favproductfe.webp)


### Important Conditions

The notification feature will work only if the following conditions are met:

- At least **one customer has marked the product as a favorite**
- At least **one customer has subscribed to email notifications**



This feature enhances seller-customer engagement by allowing **personalized communication** and better control over product update notifications.


## Dashboard – Favorite Products

The **Favorite Products** section is now available on the seller dashboard, allowing sellers to quickly view the products they are following without navigating to a separate page.

![Favorite Products Dashboard](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/07/favproduct.webp)


### Multivendor Marketplace App for Wix: Favorite Product/Seller Demo

Check out: [https://egsma.io/shopify-multivendor-marketplace/](https://egsma.io/shopify-multivendor-marketplace/)

