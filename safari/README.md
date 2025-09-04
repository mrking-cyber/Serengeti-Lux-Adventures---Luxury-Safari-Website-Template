# Serengeti Lux Adventures - Luxury Safari Website Template

A professionally designed, multi-page website template for a luxury safari tour company, complete with a dynamic pricing system and a Stripe payment integration.

## Features

- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Dynamic Pricing:** Allows users to select a package and add-ons, with a live-updating total price.
- **Stripe Integration:** Secure and reliable payment processing with Stripe.
- **Multi-Page Structure:** Includes a home page (`index.html`), and a gallery page (`gallery.html`).
- **Clean Code:** Well-structured HTML, CSS, and JavaScript, making it easy to customize.
- **SEO Optimized:** Semantic HTML, meta tags, and alt attributes for better search engine rankings.

## Setup Instructions

This project requires **Node.js** and **npm** to run the server.

1.  **Clone or Download the Project:**
    `git clone https://github.com/your-username/your-repo-name.git`
    `cd serengeti-lux-adventures`

2.  **Install Dependencies:**
    `npm install`
    This will install `express`, `stripe`, and `cors` for the server.

3.  **Configure Stripe API Keys:**
    -   Go to your [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys).
    -   Create a file named `.env` in the root directory of the project.
    -   Add your **Stripe Secret Key** to the `.env` file like this:
        `STRIPE_SECRET_KEY=sk_test_...`
    -   Open `script.js` and replace the placeholder `pk_test_...` with your **Stripe Publishable Key**.

4.  **Start the Server:**
    `node server.js`
    The server will start on `http://localhost:3000`.

## Customization

-   **Content:** Edit the text and images directly in the `index.html` and `gallery.html` files.
-   **Styling:** All visual styles are in the `style.css` file.
-   **Prices:** You can change the package and add-on prices by editing the `data-price` attributes in `index.html`.
-   **Images:** Replace the placeholder images in the `imgs/` folder with your own high-quality photos.

## Important Note: The Contact Form

The contact form in `index.html` is a front-end component only. To make it send emails, you need to:

1.  Create a server-side endpoint (e.g., `/send-email`).
2.  Use a library like **Nodemailer** or an email service API like **SendGrid** on your server.
3.  Modify the form's `action` attribute to point to your new endpoint.
4.  Implement the logic to handle the form data and send the email.