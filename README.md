# Atelier

Fashion storefront with product filters, product pages, a shopping bag and a checkout flow.

[Live demo](https://zhusupekova.github.io/Atelier/) · [Portfolio](https://zhusupekova.github.io/) · [Browser test](tests/preview.test.mjs)

![Atelier desktop preview](docs/preview.jpg)

## Walkthrough

Browse a collection, open a product, choose a size and review the shopping bag. Product URLs use hash routing so individual items can be shared on a static host.

## Code guide

- [Products, promotions and delivery thresholds](src/data/storefront.ts)
- [Collection filters and browsing](src/components/CollectionPage.tsx)
- [Product details and options](src/components/ProductPage.tsx)
- [Shopping bag and checkout dialogs](src/components/Overlays.tsx)

## Run locally

Use Node.js 22.13 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by the development server.

This is a storefront prototype. Contact details in the repository are placeholders. No real payments are processed.

## Verification

The browser test starts a local preview of the production build and checks a user interaction in Chrome. Install Google Chrome before running it.

```sh
npm run lint
npm run build
npm test
```

The same steps run in [GitHub Actions](.github/workflows/verify.yml).
