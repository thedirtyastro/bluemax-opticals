# Bluemax Opticals

Website for an optical shop in Whitefield, Bengaluru. Visitors move a lens over a blurred photo, compare glasses and lenses, and send an enquiry on WhatsApp. Next.js and TypeScript.

## Run it

```bash
git clone https://github.com/thedirtyastro/bluemax-opticals.git
cd bluemax-opticals
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Edit the site

- **Words, links and contact details:** `lib/constants.ts and lib/content.ts`
- **Photos:** `public/images/`. Keep the file names to swap a photo. `public/images/CREDITS.md` lists where each one came from.
- **Colours and layout:** `site.css`, next to `layout.tsx`

## Before launch

- Replace the photos with the shop's own. The current ones are real stock photographs, and the footer says they are illustrative.
- Confirm that the shop offers eye tests, contact lenses, progressive lenses and children's glasses.
- Add the opening hours (`hours` in `lib/constants.ts`) and check the rating is current.
- Set `NEXT_PUBLIC_SITE_URL` to the live domain.
- Have the privacy and terms text reviewed.
