/* Supabase connection for Nurreen & Associates.
   Needs its OWN Supabase project: never reuse another firm's, or client data would mix.
   Paste the Project URL and the publishable (anon) key from Supabase → Project Settings → API.
   Both are safe to publish: access is controlled by row-level security in supabase/setup.sql.
   While empty, the site runs in local demo mode (data stays in this browser only). */
window.NA_CONFIG = {
  supabaseUrl: 'https://wtvgtxemwwokwdglgult.supabase.co',
  supabaseKey: 'sb_publishable_Z6OkKgxI3c1dJaHdcpuZGw_uEglqQwV',
};
