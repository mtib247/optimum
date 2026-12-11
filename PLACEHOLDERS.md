# Placeholders to replace before launch

## Images (in `public/images/`)

All photos except the doctor are **Unsplash stand-ins** (free for commercial use under the Unsplash License, no credit required). They show models and other clinics, not Optimum. Replace them with the clinic's own shoot before real marketing, especially the clinic rooms. Keep the same file names; if a new photo is framed differently, adjust its `pos` focus point in `content/home.ts`.

| File | Note |
| --- | --- |
| `gallery-doctor-PLACEHOLDER.png` | **Must be replaced with a photo of the real doctor.** Patients will assume the person shown is your doctor. |
| `gallery-clinic-1..4.jpg`, `experience-interior.jpg` | Rooms from other clinics. Replace first: patients will take them as Optimum's rooms. |

### Stand-in sources

| File | Unsplash page |
| --- | --- |
| `hero-slide-1.jpg` | https://unsplash.com/photos/a-woman-in-a-white-top-with-her-hands-on-her-chest-_5c6OMrr5LI |
| `hero-slide-2.jpg` | https://unsplash.com/photos/topless-woman-with-eyes-closed-3w14X-Yxffk |
| `hero-slide-3.jpg` | https://unsplash.com/photos/woman-with-white-flower-on-her-ear-uo0nqpI3OGg |
| `experience-interior.jpg` | https://unsplash.com/photos/a-white-room-with-a-tree-in-the-center-X8Y3CJA0aNs |
| `laser-band.jpg` | https://unsplash.com/photos/a-woman-laying-on-top-of-a-bed-with-a-hair-dryer-_A0jYQvTm9M |
| `card-laser-lifting.jpg` | https://unsplash.com/photos/a-woman-getting-a-facial-peel-from-a-doctor-HtXyytr9304 |
| `card-injectables-boosters.jpg` | https://unsplash.com/photos/a-woman-getting-her-hair-done-by-a-hair-stylist-GjhkH-Pt99s |
| `card-facials-skincare.jpg (cropped)` | https://unsplash.com/photos/a-woman-is-laying-down-with-her-eyes-closed-MGKzomg0Dts |
| `card-hair-restoration.jpg` | https://unsplash.com/photos/a-woman-getting-her-hair-washed-in-a-salon-JZxYImAay2Y |
| `card-bridal-glow.jpg` | https://unsplash.com/photos/a-woman-wearing-a-red-and-gold-bridal-outfit-3nYzHXMUV7k |
| `tile-dermal-fillers.jpg` | https://unsplash.com/photos/a-woman-receiving-a-cosmetic-injection-on-her-chin-35IcCEwNTqc |
| `tile-botox.jpg` | https://unsplash.com/photos/woman-receiving-cosmetic-injection-near-her-eye-NshDDYxfGUg |
| `tile-korean-skin-boosters.jpg` | https://unsplash.com/photos/a-woman-is-holding-a-sys-in-her-hand-qjQkSWU-AoM |
| `tile-pdrn-polynucleotide.jpg` | https://unsplash.com/photos/a-bottle-of-perfume-on-a-table-D44p6Ubx-9E |
| `tile-lip-enhancement.jpg` | https://unsplash.com/photos/a-woman-in-a-hospital-gown-is-getting-an-injection-wsLalHyHflQ |
| `tile-vline-jaw-slimming.jpg` | https://unsplash.com/photos/woman-with-blonde-hair-looking-down-wTntvXR4aRg |
| `tile-under-eye.jpg` | https://unsplash.com/photos/a-person-with-a-white-tube-in-the-mouth-ll5bh3aawV4 |
| `tile-exosome.jpg` | https://unsplash.com/photos/a-glass-bottle-with-a-liquid-inside-of-it--bRyA4PRPKg |
| `gallery-clinic-1.jpg` | https://unsplash.com/photos/modern-white-reception-area-with-curved-lines-and-glass-partitions-ECBg5FQkBXI |
| `gallery-clinic-2.jpg` | https://unsplash.com/photos/a-white-counter-in-a-room-with-a-chandelier-QZ8aqXvP8LQ |
| `gallery-clinic-3.jpg` | https://unsplash.com/photos/skincare-products-on-hallway-shelves-uaD-0u_DwQw |
| `gallery-clinic-4.jpg` | https://unsplash.com/photos/woman-sitting-in-a-modern-waiting-room-reading-jH05wxjmAWE |
| `cta-leaves.jpg` | https://unsplash.com/photos/green-leaf-plants-xljtGZ2-P3Y |

## Contact details (in `content/site.ts`)

| Item | Current value |
| --- | --- |
| Address | Gulshan 2, Dhaka, Bangladesh |
| Phone | +880 1XXX-XXXXXX (`tel:+8801XXXXXXXXX`) |
| Email | hello@optimumderma.com.bd |
| WhatsApp | https://wa.me/880XXXXXXXXXX |
| Domain | https://optimumderma.com.bd (used for SEO tags and structured data) |
| Facebook, Instagram, YouTube | Generic site home pages |

## Structured data (in `app/page.tsx`)

- `MedicalClinic` address, phone and opening hours (Sat to Thu, 10:00 to 20:00) are placeholders.

## Prices (in `content/prices.ts`)

- **All prices and packages are indicative**: typical Gulshan / Dhaka rates, set from public Dhaka price reports (Dec 2026). Replace with the clinic's real price list before launch.
- Package "was" prices are the sum of the single-session prices.

## Doctors (in `content/pages.ts`)

- 3 placeholder profiles: name, photo, qualifications, BMDC number and bio all "to be added".

## Results (in `content/pages.ts`)

- 6 empty before/after slots. Add only real, consented, unretouched patient photos.
- "What to expect" timings are typical ranges; have the lead dermatologist check them.

## Booking (`/book`)

- The form opens WhatsApp with the patient's details, sent to the placeholder WhatsApp number above. Nothing is stored.
- Opening hours (Sat to Thu 10am to 8pm, Friday closed) are placeholders.

## Pages linked but not built yet

`/privacy` and `/terms` are written as a plain-English draft in `content/legal.ts`. A Bangladeshi lawyer and the clinic must review them before launch. Assumed policies to confirm: 24-hour notice to change or cancel, arrive 10 minutes early, payment due on the day, booking messages deleted after 12 months.
