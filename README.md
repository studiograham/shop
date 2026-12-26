# Little Layers by Murphy

Murphy's 3D print shop at https://littlelayers.studiograham.net.
A Jekyll site, so GitHub Pages rebuilds it automatically when anything changes.

## Opening the shop

In `_config.yml`:

1. Set `order_email:` to the address orders should go to.
2. Change `open: false` to `open: true`.

Until then, the shop shows "Opening soon" and has no Order buttons.

## Adding, changing or removing items

Everything for sale is in `_data/products.yml`, one block per item, in the order they appear on the page.
The top of that file explains each field. The three items marked `sample: true` are placeholders: delete them before opening.

- `status` is `available` (Ready to go), `made-to-order` or `sold-out`.
- Sold-out items stay on the page, greyed out, with no Order button.
- For a photo, upload it to `assets/photos/` and add `photo: /assets/photos/dragon.jpg` to the item.
  Square photos look best.

## What's where

- `index.html`: the page (hero, shop, how to order, about)
- `assets/css/shop.css`: the look (colours at the top)
- `assets/fonts/`: Fredoka and Nunito, both SIL Open Font Licence
- `_config_preview.yml`: only for previewing with the sample items switched on
- `CNAME`: tells GitHub Pages the shop lives at littlelayers.studiograham.net
