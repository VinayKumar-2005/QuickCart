# QuickCart 🛒 - The Ultimate Electronics Marketplace

QuickCart is a modern, two-way e-commerce platform dedicated exclusively to buying and selling electronic gadgets. Whether you are looking for a brand-new laptop, a refurbished smartphone, or want to sell your old tech, QuickCart provides a seamless, fast, and secure experience.

## 🚀 Unique Selling Points (USPs)
* **100% Electronics Focused:** Tailored search and filtering specifically for tech gadgets (RAM, Processor, Condition, etc.).
* **Unified Account System:** No need for a separate seller account. Any logged-in user can instantly switch to the Seller Dashboard and start selling.
* **Price Comparison:** Clearly displays the Original Market Price alongside the Seller's Offer Price so buyers can easily spot great deals.
* **Condition Badges:** Clear tags for products (Brand New, Like New, Good, Refurbished) to ensure transparency between buyers and sellers.

---

## 🛠️ Tech Stack

**Frontend:**
* **Next.js (App Router):** Fast, SEO-friendly React framework.
* **React.js:** Component-based UI development.
* **Tailwind CSS:** Utility-first styling for a beautiful, responsive design.
* **React Context API:** Global state management (Cart, User Status).

**Backend & Database:**
* **Next.js API Routes:** Serverless backend directly integrated into Next.js.
* **MongoDB:** Flexible NoSQL database for products, users, and orders.
* **Cloudinary:** Secure and fast cloud storage for handling product image uploads.

**Authentication:**
* **Clerk Auth:** Modern authentication for secure Email and Google Login.

---

## ✨ Key Features

### For Buyers 🛍️
* **Smart Search:** Easily find specific gadgets using the top search bar.
* **Secure Login:** Quick authentication via Clerk.
* **Shopping Cart:** Add, remove, and manage items before checkout.
* **User Profile:** Dedicated `/account` page to manage personal details and order history.

### For Sellers 🏪
* **Seller Dashboard:** A private route (`/seller`) to manage business operations.
* **Add Products:** Upload images, set descriptions, categories, original prices, and offer prices.
* **Inventory Management:** View and edit listed products.
* **Order Tracking:** Monitor incoming orders and update delivery statuses.

---

## 💻 Getting Started (Local Setup)

Follow these steps to run the QuickCart project on your local machine.

### 1. Clone the repository
```bash
git clone [https://github.com/yourusername/QuickCart.git](https://github.com/yourusername/QuickCart.git)
cd QuickCart


Install Dependencies
Bash
npm install

Setup Environment Variables
Create a .env.local file in the root directory of your project and add the following keys. (You will need to get these keys from your Clerk, MongoDB, and Cloudinary dashboards).

Code snippet
# Clerk Authentication Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# MongoDB Connection String
MONGODB_URI=your_mongodb_connection_string

# Cloudinary Keys
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

4. Run the Development Server
Bash

### How to use this:
1. Open your VS Code.
2. If you already have a `README.md` file in your project, open it, delete the old text, and paste this new text. 
3. If you don't have one, create a new file, name it exactly `README.md` (with capital letters), and paste the text inside. 

This will make your GitHub repository look incredibly professional whenever you upload your code! Let me know when you are ready to start coding the next feature.
npm run dev
