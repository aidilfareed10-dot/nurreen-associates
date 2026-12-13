/* Sample data for Nurreen & Associates. Used by the local demo mode, and by tools/make-setup-sql.js
   to generate the identical starting data for the Supabase database. */
(function (root) {
  const AREAS = [
    'General Civil Litigation',
    'Commercial Litigation & Contract Disputes',
    'Construction Law & Infrastructure',
    'Injunctions & Specific Performance',
    'Debt Recovery & Insolvency',
    'Property & Land Disputes',
    'Shareholder Disputes & Corporate Advisory',
    'Arbitration & Mediation (ADR)',
    'Foreign Investment & Cross-Border Matters',
  ];

  const TEAM = [
    { name: 'Nurreen Najieha binti Yuhanas Zafarullah', role: 'Senior Partner' },
    { name: 'Ajlali Rasyidah binti Anuar', role: 'Senior Partner' },
  ];

  // Sample sign-ins (also created in the Supabase setup script). Remove before real client data is used.
  const DEMO = {
    staff: { email: 'staff@example.com', password: 'NaStaff#2026' },
    client: { email: 'client@example.com', password: 'NaClient#2026' },
  };

  function seed(daysFromNow) {
    return {
      settings: {
        firmName: 'Nurreen & Associates',
        phone: '+602-324 8891',
        email: 'nassociates@gmail.com',
        // Indicative MYR conversion rates — editable by admin.
        rates: { MYR: 1, USD: 0.236, SGD: 0.305, GBP: 0.178, EUR: 0.204, AUD: 0.358, AED: 0.867, SAR: 0.885, CNY: 1.69, JPY: 34.9, IDR: 3790 },
      },
      users: [
        { id: 'u_admin', role: 'admin', name: 'Nurreen Najieha binti Yuhanas Zafarullah', title: 'Senior Partner', email: DEMO.staff.email, password: DEMO.staff.password, tz: 'Asia/Kuala_Lumpur', lang: 'en', currency: 'MYR' },
        { id: 'u_sarah', role: 'client', name: 'Sarah Thompson', email: DEMO.client.email, password: DEMO.client.password, company: 'Harbourline Capital Ltd', country: 'United Kingdom', phone: '+44 20 7946 0123', tz: 'Europe/London', lang: 'en', currency: 'GBP', joined: daysFromNow(-60) },
        { id: 'u_wei', role: 'client', name: 'Lim Wei Jie', email: 'weijie@example.com', company: 'Straits Build Pte Ltd', country: 'Singapore', phone: '+65 6123 4567', tz: 'Asia/Singapore', lang: 'zh', currency: 'SGD', joined: daysFromNow(-120), pending: true },
        { id: 'u_omar', role: 'client', name: 'Omar Al-Mansouri', email: 'omar@example.com', company: 'Gulf Horizon Holdings', country: 'United Arab Emirates', phone: '+971 4 123 4567', tz: 'Asia/Dubai', lang: 'ar', currency: 'AED', joined: daysFromNow(-25), pending: true },
      ],
      matters: [
        {
          id: 'm1', ref: 'NA/CL/2026/0142', clientId: 'u_sarah', title: 'Joint-venture breach of contract — Harbourline v. Meridian Properties',
          area: AREAS[1], stage: 3, lawyer: 'Nurreen Najieha binti Yuhanas Zafarullah', opened: daysFromNow(-55), court: 'Kuala Lumpur Court Complex',
          nextEvent: { label: 'Case management (e-Review)', date: daysFromNow(9, 9, 30) },
          updates: [
            { date: daysFromNow(-55), text: 'Matter opened. Engagement letter and remote KYC completed.' },
            { date: daysFromNow(-41), text: 'Letter of demand issued to Meridian Properties Sdn Bhd.' },
            { date: daysFromNow(-20), text: 'Writ of summons and statement of claim filed via e-Filing.' },
            { date: daysFromNow(-6), text: 'Defence received. We are preparing the reply and a summary judgment assessment.' },
          ],
        },
        {
          id: 'm2', ref: 'NA/PR/2026/0157', clientId: 'u_sarah', title: 'Purchase of commercial unit, Bangsar South — due diligence',
          area: AREAS[8], stage: 2, lawyer: 'Ajlali Rasyidah binti Anuar', opened: daysFromNow(-18), court: '—',
          nextEvent: { label: 'State consent application review', date: daysFromNow(14) },
          updates: [
            { date: daysFromNow(-18), text: 'Instructions received. Title search and encumbrance check requested.' },
            { date: daysFromNow(-7), text: 'Title search clean. Foreign-purchaser threshold confirmed for Kuala Lumpur; consent application being prepared.' },
          ],
        },
        {
          id: 'm3', ref: 'NA/CN/2026/0118', clientId: 'u_wei', title: 'CIPAA adjudication — unpaid progress claims',
          area: AREAS[2], stage: 4, lawyer: 'Ajlali Rasyidah binti Anuar', opened: daysFromNow(-110), court: 'AIAC (CIPAA adjudication)',
          nextEvent: { label: 'Adjudication decision expected', date: daysFromNow(5) },
          updates: [
            { date: daysFromNow(-110), text: 'Payment claim served under CIPAA 2012.' },
            { date: daysFromNow(-70), text: 'Adjudicator appointed by AIAC.' },
            { date: daysFromNow(-30), text: 'Adjudication reply filed.' },
          ],
        },
        {
          id: 'm4', ref: 'NA/CO/2026/0163', clientId: 'u_omar', title: 'Shareholder agreement — Malaysian subsidiary set-up',
          area: AREAS[6], stage: 1, lawyer: 'Nurreen Najieha binti Yuhanas Zafarullah', opened: daysFromNow(-10), court: '—',
          nextEvent: { label: 'Draft SHA for review', date: daysFromNow(3) },
          updates: [{ date: daysFromNow(-10), text: 'Engagement letter issued. Awaiting certified passport copies for KYC.' }],
        },
      ],
      documents: [
        { id: 'd1', matterId: 'm1', clientId: 'u_sarah', name: 'Engagement letter (signed).pdf', size: 184320, by: 'firm', date: daysFromNow(-55), category: 'Engagement' },
        { id: 'd2', matterId: 'm1', clientId: 'u_sarah', name: 'Statement of claim — sealed.pdf', size: 612000, by: 'firm', date: daysFromNow(-20), category: 'Court filing' },
        { id: 'd3', matterId: 'm1', clientId: 'u_sarah', name: 'JV agreement 2023.pdf', size: 1240000, by: 'client', date: daysFromNow(-50), category: 'Evidence' },
        { id: 'd4', matterId: 'm2', clientId: 'u_sarah', name: 'Title search result.pdf', size: 98000, by: 'firm', date: daysFromNow(-7), category: 'Due diligence' },
        { id: 'd5', matterId: 'm3', clientId: 'u_wei', name: 'Adjudication reply.pdf', size: 870000, by: 'firm', date: daysFromNow(-30), category: 'Court filing' },
      ],
      messages: [
        { id: 'msg1', clientId: 'u_sarah', matterId: 'm1', from: 'firm', author: 'Nurreen Najieha binti Yuhanas Zafarullah', text: 'Dear Sarah, the defence has been filed. I have uploaded a short note on our next steps — happy to walk you through it on a call at a time that suits London.', date: daysFromNow(-6), read: false },
        { id: 'msg2', clientId: 'u_sarah', matterId: 'm1', from: 'client', author: 'Sarah Thompson', text: 'Thank you. Could we speak next Tuesday afternoon UK time?', date: daysFromNow(-5), read: true },
        { id: 'msg3', clientId: 'u_wei', matterId: 'm3', from: 'firm', author: 'Ajlali Rasyidah binti Anuar', text: 'The adjudicator has confirmed the decision timeline. We will update you as soon as it is delivered.', date: daysFromNow(-3), read: false },
      ],
      invoices: [
        { id: 'i1', number: 'NA-INV-2026-0311', clientId: 'u_sarah', matterId: 'm1', amount: 18500, status: 'paid', issued: daysFromNow(-50), due: daysFromNow(-36), items: 'Professional fees — pre-action & filing' },
        { id: 'i2', number: 'NA-INV-2026-0388', clientId: 'u_sarah', matterId: 'm1', amount: 9200, status: 'unpaid', issued: daysFromNow(-4), due: daysFromNow(10), items: 'Professional fees — defence review; disbursements' },
        { id: 'i3', number: 'NA-INV-2026-0354', clientId: 'u_wei', matterId: 'm3', amount: 26000, status: 'unpaid', issued: daysFromNow(-20), due: daysFromNow(-6), items: 'CIPAA adjudication — professional fees' },
      ],
      appointments: [
        { id: 'a1', clientId: 'u_sarah', when: daysFromNow(4, 16, 0), mode: 'Video (Zoom / Google Meet)', lawyer: 'Nurreen Najieha binti Yuhanas Zafarullah', topic: 'Reply to defence — strategy call', status: 'confirmed' },
        { id: 'a2', clientId: 'u_omar', when: daysFromNow(2, 14, 0), mode: 'Video (Zoom / Google Meet)', lawyer: 'Nurreen Najieha binti Yuhanas Zafarullah', topic: 'SHA kick-off', status: 'requested' },
      ],
      enquiries: [
        { id: 'e1', name: 'Hiroshi Tanaka', email: 'h.tanaka@example.jp', phone: '+81 3 1234 5678', country: 'Japan', area: AREAS[8], mode: 'Video (Zoom / Google Meet)', tz: 'Asia/Tokyo', slot: daysFromNow(3, 10, 0), message: 'We are a Japanese manufacturer planning a JV in Selangor and need advice on structuring and shareholder protections.', urgent: false, date: daysFromNow(-1), status: 'new' },
        { id: 'e2', name: 'Priya Raman', email: 'priya.r@example.com', phone: '+61 2 9876 5432', country: 'Australia', area: AREAS[5], mode: 'Telephone', tz: 'Australia/Sydney', slot: daysFromNow(2, 11, 0), message: 'Dispute with a tenant over a property I own in Mont Kiara. I live in Sydney.', urgent: true, date: daysFromNow(0), status: 'new' },
      ],
    };
  }

  root.NA_SEED = { AREAS, TEAM, DEMO, seed };
})(typeof window !== 'undefined' ? window : globalThis);
