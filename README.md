# SOLE Store Demo

A polished, responsive mini storefront for SOLE, a premium everyday sneaker brand. Built as a local-only React + TypeScript + Vite demo for Origin recordings.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production check

```bash
npm run build
```

## Features

- Editorial responsive homepage with hero, collection, story, newsletter, and footer sections
- Functional category filters for All, Running, Lifestyle, and Basketball
- Product search from the navigation bar
- Local shopping bag with add, quantity, remove, subtotal, empty state, and Escape-to-close behavior
- Add-to-bag toast notifications and live navigation item count
- Mobile navigation menu
- Local newsletter validation and success feedback without an external service
- Product photography loaded from stable Unsplash image URLs

## Suggested Origin recording flow

1. Start on the hero and click **Shop collection**.
2. Switch between category filters and hover product imagery.
3. Add a product, add it again, then open the shopping bag.
4. Increase and decrease quantity, remove an item, and show the subtotal.
5. Use search to filter by a product name.
6. Resize to a mobile viewport and open the menu.
7. Submit the newsletter once with an invalid email and once with a valid local test address.
