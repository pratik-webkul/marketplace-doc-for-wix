---
title: Custom Fields
description: Custom Fields
date: 2025-10-07
author: Chirag Tyagi
---

# User Guide for Custom Fields



 What is a custom field?
-----------------------------
The Custom field allows a user to provide additional information. Like in [Multi-Vendor Marketplace](/zenith/introduction/) app, you can create custom fields for products, orders as well as sellers.

Using these fields, you can ask your sellers to provide their extra information during signing up on your store.

You can display this information on the frontend, i.e., the seller profile page. Similarly, you can create these fields for the product form.

While adding products to the store, sellers provide the additional information, and the system displays it on the product description page for customers.

There is one more option to add custom fields to the orders. Go through the documentation to know more!

 Custom Fields for Seller
--------------------------
These are the by-default Seller Signup page fields: Seller Name, Email, Password & Confirm Password.

[![seller signup page](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/1signuppage.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/1signuppage.webp)

Now, if the admin wants to add extra fields on this page, he can do so by creating custom fields from his MultiVendor Admin Panel.

Let's jump into the process of adding these fields.

Go to **MultiVendor Marketplace Admin Panel** > **Configuration** > **Custom** **Fields** > **+Add Custom Fields**

[![add custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/addcustomfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/addcustomfield.webp)

The system will redirect you to the following page:

[![fill the custom field details](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/addcustomfieldform.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/addcustomfieldform.webp)

FIELD FOR: Select SELLER

FIELD NAME: Name of the custom field that you want to add

INPUT TYPE: You can choose the type of input for the added custom field.

REQUIRED: Choose whether you want to make the custom field mandatory or not.

SHOW ON YOUR SHOP: Choose whether you want to show the custom field on your storefront or not.

SEQUENCE: Enter the position of the custom field.

Types of custom fields that can be added:
------------------------------------
### **TEXT**

Admin can use this to add additional details like the seller's phone number, city, zip code, and more.

The system displays the TEXT input type on the frontend like this:

Because I have marked this field to be mandatory from the backend, there is an asterisk mark on this field. Making it mandatory for sellers to provide this information for creating the account.

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/2contactsignup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/2contactsignup.webp)

### TEXT AREA

Admin can use this to create custom fields for details like the seller’s address or their previous experience.

This input type provides a larger text column to fill up lengthy information.

Frontend:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/3addresssignup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/3addresssignup.webp)

### FILE

This input type is used to fetch information like seller's GST documents, policy documents, profile image or any like of document that you want.

> Make sure that the maximum file size which can be upload shouldn't exceed 3MB.

Frontend:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/4filesignup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/4filesignup.webp )

### DROPDOWN

This input field is used to create custom fields for entries like DOB, Gender, Country or State.

So, when the admin selects 'Dropdown' as the input field, he will get options to add the dropdown menus.  
**Note: As per the current flow the app can accommodate a maximum of 250 dropdown options.  
**  
Refer:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/editcustomfieldform.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/editcustomfieldform.webp)

Frontend:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/5dropdownsignup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/5dropdownsignup.webp)

**Note: On editing the Custom Field, the admin will not be able to change the type of Custom Field.**

### Reorder Dropdown Custom Field Options

The admin can now reorder the options of a dropdown custom field using **drag-and-drop**.

For example, if the current order of the dropdown options is:

- 1
- 2
- 3
- 4
- 5
The admin can rearrange them to any preferred order, such as:

- 1
- 3
- 5
- 4
- 2
> **Note:** The updated order will be reflected wherever the dropdown custom field is used, including on the **Multivendor Marketplace Product Page**, ensuring that sellers see the options in the exact order configured by the admin.

### Number

This input type can be used when the seller needs to enter numeric values. It now also supports **decimal (real number)** format, which allows the seller to provide more precise inputs.

For example, a seller can now enter their **expected delivery time in days** in decimal format, like `1.5` days (which means 1 day and 12 hours) or `2.75` days (2 days and 18 hours).

The number input field will appear with the ability to accept both whole numbers and decimal values.

[![number type custom filed](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/6numbersignup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/6numbersignup.webp)

### Help Text for Seller Custom fields

*   We have added the field "Help Text" to the create custom field for the sellers.

*   To add help text to the custom field for the sellers, navigate to the Multivendor Admin panel, then go to Configuration > Custom Field.

[![help text](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/helptextcustomfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/helptextcustomfield.webp)

If the **"Show Custom Field"** setting is enabled, the help text will appear directly beneath the custom field title. (making it always visible to users)

[![Text](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/7helptextsignup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/7helptextsignup.webp)

However, if this setting is disabled, the help text will only appear when users click the (?) question mark icon next to the field title.

[![Question](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/8helptextsignup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/8helptextsignup.webp)

 Custom Fields on the Seller's Account Page:
--------------------------
After registration, the seller can view the custom fields details on the following page: **MultiVendor Marketplace Seller Panel** > **Profile** > **My Account**:

[![seller custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/sellerextrainfo.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/sellerextrainfo.webp)

The seller can update this information from this section.

 Custom Field on the Seller's Profile Page:
-----------------------------------------
This is how the custom details will be present on the storefront for your customers.

[![seller custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/24071303/AwesomeScreenshot-Seller-Profile-demo-store-2019-07-24-12-07-10.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/24071303/AwesomeScreenshot-Seller-Profile-demo-store-2019-07-24-12-07-10.png)

### How can the admin download the files uploaded by the seller via custom field?

The admin can easily download the files by visiting Multivendor Marketplace Admin Panel > Sellers > Seller Listing > Edit:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/downloadimgcustomfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/downloadimgcustomfield.webp)

The admin can view all the custom fields detail on the following page. Moreover, he can also upload or download the files if any.

Custom Field for Product
---------------------------------
Similarly, the admin can add custom fields for fetching extra information regarding the products from the sellers.

While creating custom fields for the products, we have now introduced a new input type i.e, "MULTI\_SELECT".

### Multiple- selection

This input is used for multiple selections of the options.

So, when the admin chooses "Multiselect" as the input type, he/she will get the option to add multiple options to select.

The added options will be available for multiple selections while adding/editing product.

[![screenshot-sp-seller.webkul.com-2022.02.01-10_15_43](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/addcustomfieldproductform.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/addcustomfieldproductform.webp)

On product form:

[![screenshot-sp-seller.webkul.com-2022.02.01-10_20_46](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfieldmultiselect.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfieldmultiselect.webp)

**NOTE**: Admin or seller can select multiple options by holding the **CTRL** key and then clicking on the desired options.

**Please note that in accordance with the existing operational flow, the app presently permits a maximum of 50 multi-select options.**

### Product Custom fields will save as Product Metafields in Shopify

The benefit of adding custom fields as meta fields: It's useful for storing extra information regarding products.

They can be used to track data for internal use, customize the appearance of your storefront and optimize SEO.

Also, Metafields help to store and transfer data between your store and another ecommerce system such as CRM, ERP, or IMS.

In short, Metafields allows you to add additional custom data in your Shopify store.

### Add Product Custom Fields as Product Tags

In case you are adding a product custom field with input type as drop-down, you will get an option to add the custom value as a product tag.

While adding the product custom field, simply enable the 'Add Tag For Products' option. Next, when the seller/admin will enter the value in the custom field,

it will also be automatically added as a tag for that particular product.

**Note**: This is only for 'product custom fields' & input type as 'drop-down'.

IMPORTANT NOTE:- Textarea is not supported in the case of Custom Field for products.

[![image-4](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/dropdownaddtagtoproduct.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/dropdownaddtagtoproduct.webp)

```liquid
    <div class="wk_product_custom_file_type clearfix" data-productid ="{{product.id}}" style="display:none; border-bottom:1px solid #ddd; border-top:1px solid #ddd; padding:5px;"></div>
```
Find the code on multivendor **admin** panel > **Configuration** > **Instruction** **for** **Marketplace**.

[![seller custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/extrainfofiletype.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/extrainfofiletype.webp)

**Adding Field:**

Select the **Field For** entry as **Product**. You can choose the input type according to the additional information type. Further, fill the form as described earlier and save.

Once the admin creates the custom product fields from his end, the seller will have all these fields in the **add product** page.

**MultiVendor Marketplace Seller Panel** > **Products** > **Products Listing** > + **Add Product**:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfieldsseller.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfieldsseller.webp)

Furthermore, once the seller will add a new product with the following details, here is how it will be visible on the storefront:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/Custom-Field-Test-Product-%E2%80%93-JohnDoe2-1.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/Custom-Field-Test-Product-%E2%80%93-JohnDoe2-1.png)

If the admin has added a file type custom field then he can download the file from the edit product page > multivendor admin panel.

### Help Text for Product Custom fields

*   We have added the field "Help Text" on the create custom field for the products.

*   To add help text to the custom field for the product, navigate to the Multivendor Admin panel, then go to Configuration > Custom Field.

[![help test](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/helptextcustomfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/helptextcustomfield.webp)

If the **"Show Custom Field"** setting is enabled, the help text will appear directly beneath the custom field title.  
(making it always visible to users)

[![plz enter](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfieldhelptext.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfieldhelptext.webp)

However, if this setting is disabled, the help text will only appear when users click the (?) question mark icon next to the field title.

[![No help text](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/helptextsymbol.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/helptextsymbol.webp)

### Default Value for Product Custom fields

*   You can set a Default Value for a custom field for Products. This allows you to pre-fill the field with a specific value, making it easier for sellers to provide consistent information and ensuring a smoother data entry process.
*   To enable the default value on the custom field option, you can navigate to the Multivendor Admin panel, and then go to Configuration > Custom Field. When you add a custom field and select "Product" for the field type, then the “Enable default value on Custom field” option will become available.

[![Default](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfielddefaultvalue.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/customfielddefaultvalue.webp)

_**Note:** For the input type "File," a default value can not be set. However, for the other input type, a default value can be established._

Custom field for ORDERS
----------------------------
For this, firstly the admin needs to enable the following option: ALLOW SELLER TO ADD EXTRA INFORMATION FOR ORDER from the Order Configuration page.

After this, the admin will get the option to add custom fields on orders.

Go to **MultiVendor Marketplace Admin Panel** > **Customization** > **Order Configuration**.

[![order-1](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/allowsellertoaddextrainfo.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/allowsellertoaddextrainfo.webp)

ALLOW SELLER TO ADD EXTRA INFORMATION FOR ORDER: Enable this option to let your sellers add extra information regarding the order.

UPDATE EXTRA INFORMATION ABOUT THE ORDER AT SHOPIFY END: From this option, you can choose whether you want to update extra information at the Shopify end or not.

Now, the admin can add these fields to the order by going to **MultiVendor Marketplace Admin Panel** > **Configuration** > **Custom Fields** > **+Add Custom Fields**

> INPUT TYPE can be Text & File. You can SHOW FIELD either on note attribute or order note.

[![Add custom field ](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/ordercustomfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/ordercustomfield.webp)

### Code Pasting

To reflect the product custom fields on the product description page, the admin needs to do some code pasting.

Admin will have the code on the following page: **MultiVendor Marketplace Admin Panel** > **Configuration** > **Instruction for Marketplace**:

[![custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/extrainfoproductcode.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/extrainfoproductcode.webp)

Display extra information about the product on your store's product description page by pasting the following code in the **product-template.liquid** file:
```liquid
    {% include 'wk-custom-meta-field' %}
```
**Note**:

If in case, the custom fields aren't visible on storefront then search for **wk-custom-meta-field.liquid** file.

Further, if you are unable to find the **wk-custom-meta-field.liquid** file on Shopify backend, then click on the '**Regenerate**' button.

This action will create a template file by the name '**wk-custom-meta-field.liquid**'.

**Note**:

Let say that you've added five custom fields but you want to display only two of them on the storefront. This can be achieved by pasting the following code in the desired template file:
```liquid
    <p>{{ product.metafields.wk_custom_field["custom field label"] }}</p>
```
Mind that, before pasting this code, you need to replace 'custom field label' text with the label of the custom field that you want to show on the storefront.

Similarly, if you want to display _n_ number of custom fields out of _m_, you need to add _n_ number of codes with their respective custom labels.

Example- For adding three custom fields, we need to paste the code like this (this is just a demo example):

1st line:
```liquid
    <p>{{ product.metafields.wk_custom_field["shipping charges"] }}</p>
```
2nd line:
```liquid
    <p>{{product.metafields.wk_custom_field["extra policy"] }}</p>
```
3rd line:
```liquid
    <p>{{ product.metafields.wk_custom_field["seller info"] }}</p>
```
To implement the same, you'll need to have advanced knowledge of **Shopify's Templating Language**, i.e., **Liquid**.

So, ask your developers to do the same.  
  
(Let us know if you want this customized by our developers. Mind that, it will be a paid customization.)

**Note:**

Let say, for example, if a merchant wants to show a product's custom detail on that product's order page, he can paste the same code in the customers/order.liquid file.

Respectively, to show the product custom detail on the desired page, you need to paste the following codes in the respective liquid file templates.

### How to find the product-template.liquid file?

Simply, go to **Shopify backend** \> **Online Store** > **Themes** > **Actions** > **Edit Code**

[![edit theme](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/24085248/AwesomeScreenshot-demo-store-Themes-Shopify-2019-07-24-14-07-54.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/24085248/AwesomeScreenshot-demo-store-Themes-Shopify-2019-07-24-14-07-54.png)

Search for the file name, paste the codes and save.

[![liquid files](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/24085524/AwesomeScreenshot-demo-store-Edit-Debut-Shopify-2019-07-24-14-07-73.png)](https://cdnblog.webkul.com/blog/wp-content/uploads/2019/07/24085524/AwesomeScreenshot-demo-store-Edit-Debut-Shopify-2019-07-24-14-07-73.png)

If you are having any trouble regarding the code-pasting or any other configuration, please don’t hesitate to contact us at support@webkul.com.

Restrict Custom Field by Product Type
--------------------------------
You can now restrict custom fields for your marketplace products based on product type. This feature depends on restrict product type feature.

So, to enable this feature, visit **Marketplace Admin Panel** > **Configuration** > **Restriction Configuration** \> **Enable** the option shown in the image below:

[![Restrict ](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/restrictcustomfieldproduct.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/restrictcustomfieldproduct.webp)

Once the admin enable this configuration, a new option will be added on the **Add Product** page.

So, the seller/admin can now enable **Restrict Custom Field** for individual products.

After enabling this option, you can further select which fields you want to display on front end and which don't.

If you don't restrict custom fields, all the fields will be displayed by default.

[![Product Type](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/restrictcustomfieldaddproduct.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/10/restrictcustomfieldaddproduct.webp)

Grouping of Custom Fields
-----------------------------
The admin can group multiple custom fields into different groups for improved display structure.

To do that, first, enable this configuration from the Admin Panel>>Configuration>>General configuration  

[![general config](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/groupingcustomfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/groupingcustomfield.webp)

Once this configuration is enabled, an option called "Manage Groups" will start to appear under Configuration>>Custom fields

[![manage groups](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/managegroup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/managegroup.webp)

Clicking on manage groups will redirect you to this page, where you can add a group.

[![Add Group](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/addgroup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/addgroup.webp)

Add the Group Name, select whether it is for Seller or Products, and enter the sequence.

[![Add groups](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/addcustomfieldgroup.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/addcustomfieldgroup.webp)

Next, select which custom fields you want to be included in this group.

[![select custom fields](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/secectcustomfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/secectcustomfield.webp)

On the Add product page, the custom fields will be displayed in their respective groups.

[![Add product page](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/editproduct.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/editproduct.webp)

How to edit Custom Field default value on seller side ?
----------------------------------
We have introduce a new configuration ,now, admins can allow sellers to edit the default values of custom fields directly from their seller panel.

How to Enable This Feature:

*   Enable the option: **“Allow Seller to Edit Custom Field Default Value.”**
*   Go to the **Admin Panel**.
*   Navigate to **Seller Configuration**.

[![customfield edit default value ](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/defaultvalue.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/02/defaultvalue.webp)

Once enabled, sellers will be able to update the default values of their custom fields by following these steps:

*   Log in to the **Seller Panel**.
*   Go to **Configuration >>** **Custom Fields**.
*   Select **"Edit Default Value"** to update the value.

[![edit custom field default value ](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/05/1customfield.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/05/1customfield.webp)

[![edit custom field ](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/05/2editvalue.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/05/2editvalue.webp)

Now if you want to update multiple custom fields at once?

*   **Select multiple custom fields** using the checkboxes.
*   Click on **Bulk Action > Edit Default Value**.
*   Enter the updated values and save

[![edit default value in bulk ](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/07/editinbulk-edited.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/07/editinbulk-edited.webp)

[![edit in bulk ](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/07/save-edited.webp)](https://cdnblog.webkul.com/blog/wp-content/uploads/2025/07/save-edited.webp)

Don't have a marketplace but want to build one?  
Get the app: [Multi-Vendor Marketplace for Wix](https://apps.shopify.com/multi-vendor-marketplace).

## New Configuration: Permission for Seller in Custom Fields

We have introduced a new configuration, **"Permission for Seller"**, for Product Custom Fields. This feature allows the admin to control how sellers can access and manage custom field data.

**Note:** This configuration is currently applicable only to Product Custom Fields.

### Available Permission Options

The admin can choose one of the following permission levels for each custom field:

![Permission for Seller Configuration](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/customfieldnewconfig.webp)

### 1. Read Only

When Read Only is selected:

- The custom field will be visible to the seller on the add prouduct form page and edit product page.

![Read Only Permission](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/06/readonly.webp)

- Sellers can view the field value but cannot modify it from the seller panel.
- During product updates through CSV file, any value provided by the seller for this custom field will be ignored.
- The existing custom field value will remain unchanged.

### 2. Read and Write

When Read and Write is selected:

- The custom field will be visible to the seller on the add prouduct form page and edit product page.
- Sellers can view and modify the field value from the seller panel.
- During CSV-based product updates, sellers can update the value of the custom field.
- The new value provided in the CSV file will be successfully updated on the product.

### 3. Hide from Seller

When Hide from Seller is selected:

- The custom field will not be displayed on the add prouduct form page and edit product page to seller.
- Sellers will not be able to view or modify the field.
- The custom field column will not be available for sellers during CSV import/export operations.
- Sellers will have no access to this custom field.

### CSV Import & Export Behavior

The selected permission is also enforced during CSV-based product management.

#### Sample CSV Download

When a seller downloads the sample CSV file:

- Custom fields with Read Only permission will be included.
- Custom fields with Read and Write permission will be included.
- Custom fields with Hide from Seller permission will not be included.

#### Product CSV Import

##### Read Only

- The field will be visible in the CSV.
- Any value entered by the seller for the field will be ignored.
- No changes will be applied to the existing custom field value.

##### Read and Write

- The field will be visible in the CSV.
- Values provided by the seller will be processed and updated successfully.

##### Hide from Seller

- The custom field column will not be available to the seller in the CSV process.
- Sellers cannot update or access the field through CSV import.


## Use Display Name for Custom Fields in Product Export

We have introduced a new configuration in the **Product Configuration** section of the Multivendor Marketplace Admin Panel: **“Use Display Name in Product Export for Custom Fields.”**

![Display name for custom field in export](https://cdnblog.webkul.com/blog/wp-content/uploads/2026/08/customfield.webp)

This configuration allows you to use a custom **Display Name** for your product custom fields and include the display name in the exported product data instead of the **Field Name**, which was used by default.

### How It Works

To use this feature:

1. Go to **Multivendor Marketplace Admin Panel → Configuration → Product Configuration**.

2. Enable the **“Use Display Name in Product Export for Custom Fields”** option.

3. Once enabled, add or edit a custom field for your products.

4. Enter the required **Display Name** for the custom field.

5. The configured **Display Name** will be shown for the custom field.

6. When you export your product details, the **Display Name** will be used as the custom field name in the exported file instead of the default **Field Name**.

### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Wix ](https://egsma.io/shopify-multivendor-marketplace/)