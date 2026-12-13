# PRIME PLOT

Next.js + TypeScript + Tailwind + Supabase real estate marketplace.

## Run locally
1. `npm install`
2. Open `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` (country code + number, e.g. 919876543210).
3. `npm run dev` then open http://localhost:3000
4. Optional: put a hero photo at `public/hero.jpg`.

## Create your admin login (one time)
1. Supabase dashboard > Authentication > Users > Add user (email + password). Tick "Auto confirm".
2. Supabase dashboard > Authentication > Sign In / Providers > turn OFF "Allow new users to sign up".
3. SQL Editor, run:
   insert into profiles (id, role) select id, 'admin' from auth.users where email = 'YOUR_ADMIN_EMAIL';
4. Open /admin and log in.

## Deploy on Vercel
Import the project and add the 4 variables from `.env.example` in Project Settings > Environment Variables.
Set NEXT_PUBLIC_SITE_URL to your live domain.

## Security notes
- Expected price and seller contact live in `property_private` (admin-only RLS). Public queries cannot read them.
- Admin routes are protected by middleware and re-checked inside every server action.
- No service role key is used anywhere.
