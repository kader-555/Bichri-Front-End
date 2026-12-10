# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People in Mauritania who buy and sell items between themselves. Buyers and sellers matter equally: one account does both, and neither side takes priority when their needs conflict.

- **As a buyer:** find an item by search, category, price and city, then judge whether the seller is worth dealing with.
- **As a seller:** publish an item with photos, price and details, then keep the listing up to date. This covers individuals selling things they no longer need and small sellers who want an organized place for their items.

Visitors can browse without an account. An account is needed to publish, like, and rate sellers.

## Product Purpose

Bichri (بيشري) is a marketplace for listings between people. It makes buying and selling easier, clearer and better organized.

It is a learning / portfolio project with no planned public launch. Success means a complete, credible and well-crafted marketplace experience, not user or sales numbers.

## Positioning

**Know the seller before you buy.** Every listing leads to a public seller page with ratings, join date and other listings, so a buyer can judge the person as well as the item. This is the reason to choose Bichri over Facebook or WhatsApp groups.

Search, filters and free publishing support this claim; they do not replace it.

## Operating Context

- Buyers move from the home page or search, to filtered products, to a product, to the seller's page.
- Sellers publish with ordered photos (the first is the cover), then edit, mark as sold, relist or delete from their own listings page.
- Under the current draft terms, Bichri is not a party to the deal: payment and delivery happen directly between buyer and seller.
- Safety advice (inspect the item, do not pay in advance, meet in a public place) is part of the product, not only a help page.

## Capabilities and Constraints

**Working today**
- Registration, login, profile editing and password change.
- Publishing and managing listings; product search, filters and sorting; likes.
- Public seller pages and seller ratings (score and optional comment).
- Paid promotional banners on the home page, marked «مُروَّج», with a 3:1 desktop image and an optional 4:3 phone image.
- Help center, terms and privacy pages.

**Undecided**
- **Ordering.** «طلب المنتج» on the product page does nothing yet, and «مشترياتي» always shows its empty state. Do not design or write copy that promises an order, payment or delivery flow until this is decided.
- **Contact channels.** The contact page still has placeholder text for email and WhatsApp, although other help pages send people there.

**Constraints**
- Angular 21 with server-side rendering, Bootstrap 5 and Bootstrap Icons; data comes from a separate Django REST API.
- Arabic and right-to-left today. French is planned, so layouts must also work left-to-right and with French text lengths.
- Prices are in أوقية جديدة. Phone and WhatsApp numbers have 8 digits.
- The terms and privacy texts are drafts that have not had legal review.

**Terminology**
- بائع (seller), مشترٍ (buyer), إعلان (a listing), منتج (the item).
- The seller's own listings page is called both «إعلاناتي» and «منتجاتي» in the interface. The preferred name is undecided.

## Brand Commitments

All of these are fixed and must survive any redesign:

- **Name and logo:** بيشري / Bichri, with the Arabic wordmark in `public/icons/logo_default.png`.
- **Illustrated character:** the curly-haired man with glasses in a daraa, and the matching illustration style, in `public/images/`.
- **Colors:** the existing green, blue and navy brand colors, defined in `src/styles.css`.
- **Fonts:** the Thmanyah Sans and Serif families in `public/fonts/`.

## Evidence on Hand

- **Available:** the illustrations in `public/images/`, the icons in `public/icons/`, and the existing Arabic copy in the app and help center.
- **Sample only:** `public/images/product-images/` holds sample product photos, not real listings.
- **Absent:** real users, testimonials, usage or sales figures, press and partners. Do not invent them or present sample data as real activity.

## Product Principles

1. **Show the person behind the listing.** Seller information belongs where the buying decision is made.
2. **Serve both sides.** Improving one side must not make the other harder to use.
3. **Promise only what works.** Copy and controls must match what the product does today.
4. **Make caution easy.** Put safety advice at the moment it helps, in plain words.
5. **Arabic leads.** Design in Arabic and right-to-left first, without blocking French.
