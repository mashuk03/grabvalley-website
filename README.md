# Garb Valley

A B2B apparel sourcing platform connecting buyers with vetted manufacturers, built with [Astro](https://astro.build/) and deployed on Cloudflare Pages.

## Pages

- `/` — Home / value proposition
- `/suppliers` — Filterable supplier directory
- `/capabilities` — Manufacturing capabilities, materials, compliance
- `/how-it-works` — Process overview + FAQ
- `/rfq` — Request-for-quote form
- `/contact` — Contact details

## Local development

Node.js 18+ is required.

```bash
npm install
npm run dev      # start local dev server at http://localhost:4321
npm run build    # build static output to ./dist
npm run preview  # preview the production build
```

## Editing the supplier catalog

All supplier data lives in `src/data/suppliers.js`. Add, edit, or remove entries there and the
directory, filters, homepage, and RFQ dropdown update automatically.

## Connecting the RFQ form to a real inbox

The RFQ form (`src/pages/rfq.astro`) currently confirms submissions client-side.
To receive submissions by email on a static host, point the form at a no-server backend:

- **Web3Forms** (free): create an access key at https://web3forms.com, then set the form
  `action` to `https://api.web3forms.com/submit` and add
  `<input type="hidden" name="access_key" value="YOUR_KEY" />`.
- **Formspree** (free tier): set the form `action` to `https://formspree.io/f/XXXXXXX`.

Then enable the `fetch(...)` block that is commented out in the page's `<script>`.

## Deploying to Cloudflare Pages

See the deployment section in the chat, or:

1. Push this repo to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command: `npm run build` — Output directory: `dist`.
4. After the first deploy, add the custom domain `www.garbvalley.com` under
   **Custom domains**, and Cloudflare will guide the DNS setup.

### Or deploy from the CLI (Wrangler)

```bash
npm install -g wrangler
wrangler login
wrangler pages deploy dist --project-name=garbvalley
```
