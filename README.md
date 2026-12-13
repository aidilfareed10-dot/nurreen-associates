# Nurreen & Associates — website, client portal and staff portal

Static site (HTML/CSS/vanilla JS, no build step) backed by **Supabase** for logins and shared data.

| Page | What it is |
|---|---|
| `index.html` | Public website: firm, practice areas, international clients, team, FAQ, consultation form |
| `login.html` / `register.html` | Client and staff sign-in, client sign-up |
| `client.html` | Client portal: case progress, timeline, documents, messages, appointments, invoices, preferences |
| `admin.html` | Staff portal: dashboard, case-progress board, enquiries, clients, matters, appointments, messages, documents, invoices, settings |

## Connecting Supabase (one-time)

1. **Create a project** at supabase.com (any region; Singapore `ap-southeast-1` is closest to Kuala Lumpur).
2. **Run the setup script**: Supabase → SQL Editor → New query → paste the whole of `supabase/setup.sql` → Run.
   It creates the database table, the security rules, and sample data. Safe to run again.
3. **Allow instant sign-up** (recommended for the demo): Authentication → Sign In / Providers → Email → turn **off** "Confirm email".
   If you leave it on, new clients must click a confirmation email before they can sign in.
4. **Add the keys**: Project Settings → API → copy the *Project URL* and the *publishable / anon* key into `assets/js/config.js`, then commit and push.
   These two values are designed to be public; access is enforced by the row-level security in `setup.sql`.

Until step 4 is done the site runs in **local demo mode** when previewed on your own computer; on a public address the enquiry form shows an error with the phone and email instead of pretending to send.

### Staff logins

`setup.sql` creates no logins. Add staff from the SQL Editor (never commit real passwords):

```sql
select public.na_create_account('name@example.com', '<a strong password>', 'Full Name', 'admin', '{"title":"Senior Partner"}');
```

> The one-click sample logins appear only when previewing on this computer without a database.

## How the data works

- One table, `public.records (coll, id, client_id, data jsonb)`, holds enquiries, clients, matters, messages, documents, invoices and appointments.
- Row-level security: staff see everything; a client sees only rows with their own `client_id` (never enquiries or internal case notes); the public can only *insert* enquiries.
- New sign-ups always become clients. If staff created a client record first, signing up with the same email links the new login to it.
- Pages update live (Supabase Realtime, with a 30-second fallback poll), so staff see new enquiries without refreshing.
- `tools/make-setup-sql.js` regenerates `supabase/setup.sql` from the sample data in `assets/js/seed.js`.

## Running locally

```bash
python -m http.server 5530
```

## Logo

`assets/img/logo-mark.png` (light backgrounds), `logo-mark-light.png` (brightened for dark backgrounds), plus the favicon
and touch icon, are cut from the supplied logo.

## Content to confirm with the firm

- Phone number: +602-324 8891 is as printed on the letterhead; Kuala Lumpur numbers normally start +603
- Postcode 50480 is as printed on the letterhead
- Office hours (Mon–Fri, 9am–6pm) are carried over from the Nurreen Zahia site
- Partner qualifications; Ajlali Rasyidah's biography, experience and photo
- WhatsApp number (none supplied, so WhatsApp links are left out)
- Chinese and Arabic interface translations: have a native speaker review
- Bank / SWIFT details for international transfers
