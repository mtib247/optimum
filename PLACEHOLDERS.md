# Placeholders to replace before launch

## Images (in `public/images/`)

| File | Where | What to do |
| --- | --- | --- |
| `hero-slide-2.png` | Hero, slide 2 (hair restoration) | Missing. Slide 2 shows `hero-slide-1.png` until it arrives. Add the file, then change the path in `content/home.ts`. |
| `hero-slide-3.png` | Hero, slide 3 (skin boosters) | Missing. Same as above. |
| `card-bridal-glow.png` | Signature card 5 (Bridal Glow Package) | Missing. The card shows an ivory panel with the bronze leaf. Add the file, then set `image` in `content/home.ts`. |
| `gallery-doctor-PLACEHOLDER.png` | Gallery strip, tile 6 | **Must be replaced with a photo of the real doctor.** Patients will assume the person shown is your doctor. |
| `gallery-clinic-1..4.png`, `experience-interior.png` | Experience section, gallery strip | Stand-in interiors. Replace with photos of the real clinic once it is fitted out. |
| All images | Whole page | Cut from the 1024 px mockup, so they look soft on large screens. Upscale each 4x (for example with Upscayl) and keep the same file name. |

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

`/privacy` and `/terms` (footer links). They show a 404 until written.
