# UB Tap website

A lightweight, responsive, static website for UB Tap. Built with plain HTML, CSS, and JavaScript so it can be hosted independently without a framework or build step.

## What's included

- Responsive landing page
- NFC / Google Review link demo (paste a review URL, save it, and preview the destination)
- Interactive review-opportunity calculator
- Business pilot planner with copyable outline
- Contact email link
- No backend, database, API key, or paid dependency required

## Run locally

You can open `index.html` directly in a browser. For a local web server, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Framework preset: **Other**.
4. Build command: leave blank.
5. Output directory: leave blank or use `.`.
6. Click **Deploy**.

The included `vercel.json` configures clean static hosting and SPA-safe fallback behavior.

## Customize before publishing

- Update `hello@ubtap.mn` in `index.html` to the email address you want to use.
- Replace the demo's sample wording or add your business contact details.
- Paste each customer's own Google review URL into the demo to test the link.
- Update the copy, pricing, and product details to match your current offer.

## Important notes

This is a **standalone rebuild**, not a recovered export of the original ChatGPT-hosted site's private source. The original hosted page could not be read by the export process, so this project recreates the requested UB Tap functionality in independent source files.

The calculator produces illustrative estimates only. It does not guarantee review volume. The site is designed around voluntary, honest customer feedback; it does not offer incentives for reviews or filter feedback based on rating.
