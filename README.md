# GloPortal

React/Vite, Tailwind CSS and Supabase application for Garage Glo.

## Local setup

Use Node.js 24 (matching CI), run `npm ci`, and create an untracked `.env.local`:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Run `npm run dev`. Use `npm run build` and `npm run lint` before review.
The existing contact form also uses `VITE_EMAILJS_SERVICE_ID`,
`VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` when configured.
