# Google Ads plan: Appliance Repair Chennai

Everything below uses only facts already on the site. Character limits: headline 30, description 90, callout 25, sitelink title 25, sitelink description 35.

Search volumes and CPCs are not included because I have no keyword data. Check every keyword in Google Ads Keyword Planner before you commit budget.

## 1. Campaign setup

| Setting | Value |
|---|---|
| Type | Search only. Turn off Search Partners and Display expansion at first. |
| Goal | Phone calls (main), WhatsApp clicks (secondary) |
| Location | Chennai (city). Targeting option: "Presence: people in or regularly in your targeted locations". |
| Language | English. Add Tamil only after you have a Tamil landing page. |
| Schedule | Run 9 AM to 5 PM, matching your hours. Set the call asset to the same hours so calls are not shown when you are closed. |
| Devices | Mobile first. Add a +20% mobile bid adjustment once you have data. |
| Bidding | Start with Maximise clicks and a max CPC cap. Switch to Maximise conversions after about 15 to 30 conversions. |
| Match types | Phrase and exact only at the start. Add broad match later, once conversions are tracked. |
| Final URL | `https://<your-domain>/` (symptom ad group: `/#services`). Add `?utm_source=google&utm_medium=cpc`. |

Conversion tracking: set `PUBLIC_GTM_ID` in Hostinger first. The site already pushes `call_click`, `whatsapp_open` and `whatsapp_click` to the dataLayer. In GTM, create one trigger per event and send each to Google Ads as a conversion. Also turn on "Calls from ads" (call reporting) in Google Ads.

## 1b. GA4 events

The site pushes these to the dataLayer. Names are lowercase with underscores, as GA4 expects. None of them carry personal data.

| Event | Fires when | Parameter | Key event? |
|---|---|---|---|
| `call_click` | Someone taps any phone number | `link_location`: header, sticky_bar or page | Yes |
| `whatsapp_open` | Someone taps a WhatsApp button, which opens the fault chooser | `link_location` | No (intent only) |
| `whatsapp_click` | Someone sends the chooser and is taken to WhatsApp | `link_location` | Yes |
| `email_enquiry` | Someone submits the contact form, which opens their email app | `link_location`: contact_form | Yes |

`email_enquiry` is new. It records that the form was submitted and the email app was opened, not that an email was sent.

GA4 Measurement ID: `G-7XF6WB6R7D` (already set in the container file).

**Recommended events sent alongside the custom ones**

| Recommended event | Parameters | Sent when |
|---|---|---|
| `generate_lead` | `method`: phone, `link_location` | `call_click` fires |
| `generate_lead` | `method`: whatsapp, `link_location` | `whatsapp_click` fires |
| `generate_lead` | `method`: email, `link_location` | `email_enquiry` fires |
| `select_content` | `content_type`: whatsapp_chooser, `link_location` | `whatsapp_open` fires |

`generate_lead` is GA4's recommended event for a lead, so Google's reports and Ads bidding recognise it. The custom events stay for per-channel reporting. Each tap therefore sends two events: one custom, one recommended.

**Set up**
1. In GTM, go to Admin, Import Container, choose [gtm-ga4-container.json](gtm-ga4-container.json), pick your workspace, choose Merge and "Rename conflicting tags".
2. It creates: one Google tag on all pages, four custom GA4 event tags, four recommended-event tags, four custom event triggers, a `link_location` data layer variable, and a Measurement ID constant set to `G-7XF6WB6R7D`.
3. Preview in GTM with your site URL. Tap a phone number, the WhatsApp button, send the fault chooser, and submit the contact form. Confirm each event shows in the Summary and in GA4 DebugView.
4. Publish the GTM container, then set `PUBLIC_GTM_ID` (your `GTM-` ID, not the `G-` ID) in Hostinger and redeploy.
5. In GA4, Admin, Events: mark only `generate_lead` as a key event. Do not mark the custom events, or each lead counts twice. Do not mark `select_content`.
6. In GA4, Admin, Custom definitions: register `link_location` and `method` as event-scoped custom dimensions.
7. Link GA4 to Google Ads (Admin, Product links, Google Ads links).

**Counting conversions in Google Ads: pick one route, not both**
- Route A (simpler): import the GA4 key event `generate_lead` into Google Ads as one conversion. It cannot tell phone from WhatsApp in Ads, but GA4 reports show the split by `method`.
- Route B (per channel in Ads): skip the import and create Google Ads conversion tags in GTM on the same triggers (call, WhatsApp, email), so each channel is its own conversion.
Using both would count each lead twice.
- Also keep "Calls from ads" (call asset) and the WhatsApp message asset's "Conversation started". They measure different clicks from the ad itself, before the site is reached.
- With Route B, set the call and WhatsApp conversions as primary and the email one as secondary.

## 2. Ad groups and keywords

Use `"phrase"` and `[exact]` for every keyword below.

### Ad group A: Core (start here)
- [washing machine repair chennai]
- "washing machine repair in chennai"
- "washing machine service chennai"
- "washing machine repair near me"
- "washing machine mechanic chennai"
- "washing machine repair at home"
- "home service washing machine chennai"

### Ad group B: Front-load
- "front load washing machine repair chennai"
- "front loading washing machine repair"
- "front load washing machine service"

### Ad group C: Top-load
- "top load washing machine repair chennai"
- "top loading washing machine repair"
- "top load washing machine service"

### Ad group D: not used
Semi-automatic machines are not repaired, so there is no ad group for them. The letter is kept so the other group names stay the same.

### Ad group E: Symptoms (high intent)
- "washing machine not draining"
- "washing machine not spinning"
- "washing machine leaking water"
- "washing machine making loud noise"
- "washing machine door not opening"
- "washing machine not filling water"
- "washing machine error code"

Add "chennai" to the exact-match versions of these. A person searching without a city but sitting in Chennai still qualifies through your location setting.

### Ad group F: Areas (optional, add after A to E work)
Madhavaram, Perambur, Kolathur, Ambattur, Anna Nagar, Tondiarpet, Villivakkam, Purasawalkam. Pattern: "washing machine repair <area>". You serve all Chennai, so only add areas you are happy to travel to.

### Skip for now: brand keywords
Do not bid on brand names such as Samsung, LG or IFB. People searching them often want the manufacturer's own service centre, and the site states you are independent. Brand traffic would give poor relevance and wasted clicks. Revisit once you have real conversion data.

## 3. Negative keywords (add at campaign level)

Phrase match unless noted:
- Job seekers and learners: job, jobs, vacancy, hiring, salary, course, training, institute, diploma, how to, tutorial, youtube, video, diy, manual, pdf
- Buyers and sellers: buy, price list, new, second hand, used, olx, dealer, wholesale, rental, offer, discount, deals
- Not your service: customer care, toll free, helpline, complaint, service centre number, extended warranty, warranty claim, spare parts shop
- Machines you do not repair: semi automatic, semi-automatic, twin tub, top loader semi
- Other appliances (site is washing-machine focused): ac, air conditioner, fridge, refrigerator, ro, water purifier, microwave, dishwasher, geyser, tv
- Brands (until you decide to test them): samsung, lg, ifb, bosch, whirlpool, godrej, onida, haier, panasonic, electrolux, siemens, videocon, bpl
- Free: free (phrase). Review search terms weekly and add more.

## 4. Responsive Search Ad: master set (Ad groups A to D)

### Headlines (all 30 characters or fewer)
1. Washing Machine Repair Chennai (30) **pin to position 1**
2. Repair at Your Home in Chennai (30)
3. Call +91 74484 15515 Now (24)
4. Front-Load Machine Repair (25)
5. Top-Load Machine Repair (24)
6. (spare slot, no semi-automatic headline)
7. Diagnosis First, Then Estimate (30)
8. You Approve Before We Repair (28)
9. Home Visits Across Chennai (26)
10. Open 7 Days, 9 AM to 5 PM (25)
11. Written Estimate First (22)
12. Independent Repair Service (26)
13. WhatsApp Us Your Fault (22)
14. No Repair Without Your OK (26)
15. Book a Home Visit Today (23)

For ad groups B and C, pin the matching headline (4 or 5) to position 2.

### More headlines (all 30 characters or fewer)
Service and location
- Home Washing Machine Repair (27)
- Chennai Washing Machine Fix (27)
- Fix Your Washer at Home (23)
- Washer Repair at Your Door (26)
- Home Visit Washer Repair (24)
- Serving All of Chennai (22)
- Madhavaram Based, Chennai Wide (30)
- Independent Washer Repairs (26)

Trust and process (no price or speed promises)
- Know the Cost Before We Start (29)
- Estimate Before Any Work (24)
- Diagnosis Before Any Repair (27)
- Written Estimate, Your Call (27)
- Visit Charge Confirmed First (28)
- No Obligation to Go Ahead (25)

Call to action
- Washing Machine Fault? Call Us (30)
- Call or WhatsApp Your Fault (27)
- Book a Repair Visit Today (25)
- Call Now: 74484 15515 (21)
- Open Every Day, 9 AM to 5 PM (28)

Machine types
- Front-Load Washer Repair (24)
- Top-Load Washer Repair (22)

Symptoms (best for Ad group E)
- Machine Stopped Mid-Cycle? (26)
- Clothes Still Wet After Spin? (29)
- Water Under Your Washer? (24)
- Washer Making Loud Noise? (25)
- Washer Door Stuck Shut? (23)
- Error Code on Your Washer? (26)

Same-day (hedged, matches the site wording "same day when slots allow")
- Same-Day Visit if Available (27)
- Same-Day Visits When Free (25)
- Ask About Same-Day Visits (25)

Same-day description (90 or fewer):
- Same-day home visits when slots allow, 9 AM to 5 PM. Call to check today's availability. (89)

Only use these if you can really do same-day visits on most days. Never write "guaranteed same day", "within 1 hour" or "24/7". Do not put "Same-Day" in headline 1 or in every ad, so the promise does not read as certain.

A Responsive Search Ad takes only 15 headlines, so pick the best 15 per ad group. Mix one from each theme (location, process, call to action, machine type or symptom) so Google can combine them. Do not put two near-identical headlines in the same ad.

### Descriptions (all 90 characters or fewer)
1. Front-load and top-load repair at your home in Chennai. Call to book. (71)
2. We find the fault first and share the estimate. No repair starts until you approve. (81)
3. Open every day, 9 AM to 5 PM. Any visit charge is confirmed before you book. (76)
4. Based in Madhavaram, serving all Chennai. Call or WhatsApp us the symptoms today. (81)

### Display path
Each path is 15 characters at most. Path 1: `washing-machine` (15). Path 2: `repair-chennai` (14). The ad shows `yourdomain.com/washing-machine/repair-chennai`. Display only, it does not change the real URL.

Per ad group: Ad group B uses `front-load` / `repair-chennai`, Ad group C uses `top-load` / `repair-chennai`, Ad group E (symptoms) uses `washing-machine` / `fault-repair`.

## 5. Responsive Search Ad: symptoms (Ad group E)

Swap in these headlines and keep headlines 1, 2, 3, 7, 8 and 12 from the master set:
- Washing Machine Not Draining? (29)
- Machine Not Spinning? (21)
- Washing Machine Leaking? (24)
- Loud Noise From Your Washer? (28)
- Door Won't Open or Close? (25)
- Error Code on the Display? (26)
- Not Filling With Water? (23)

Description (add to the master four): "Tell us the symptom when you call. We diagnose first and you approve the estimate." (83)

## 6. Assets (extensions)

**Call asset**
- Number: +91 74484 15515, country India
- Schedule: every day, 9 AM to 5 PM
- Turn on call reporting and count calls over 30 seconds as conversions

**WhatsApp (message asset)**
- Create it under Assets, then Message, then choose WhatsApp. Google lists India as supported for Search campaigns.
- Country: India. Number: +91 74484 15515. Google asks for a WhatsApp Business number, so check that this number is on the WhatsApp Business app, not a personal WhatsApp account.
- Business name: Appliance Repair Chennai
- Call to action: "Book now". Call-to-action description (required, 30 characters max): `Book a home repair visit` (24). Alternatives: `Tell us the fault to book` (25), `Message us your washer fault` (28).
- Starter message limit on the form is 140 characters. The suggested message uses 38.
- Starter message (what the customer's chat opens with): `Hi, my washing machine needs a repair.` Same wording as the site's WhatsApp button, so the experience matches.
- Conversion: the asset reports a "Conversation started" conversion. Set it as a secondary conversion so it does not drown out phone calls.
- Schedule: same 9 AM to 5 PM as the call asset, and answer the chat inside those hours. Unanswered chats waste the click.
- New advertisers may see limited impressions at first until the account has positive interactions.
- Do not put "WhatsApp" in headlines or descriptions. Google's message asset rules say it can redirect clicks to your webpage instead. The headline "Call or WhatsApp Your Fault" and "WhatsApp Us Your Fault" from the lists above are therefore best removed from ads once the asset is live. Keep the WhatsApp mention on the website only.
- Do not make a WhatsApp sitelink (`wa.me/...`). Sitelinks must stay on your own domain, so it is likely to be disapproved.

**Sitelinks** (each links to a real page)
| Title | Line 1 | Line 2 | URL |
|---|---|---|---|
| Our Services | Faults we fix at your home | Front-load and top-load | /services/ |
| How a Repair Works | Estimate before any work | You approve every step | /#how |
| Contact Us | Call or WhatsApp us | Hours, address, service area | /contact/ |
| About Us | Independent repair business | Based in Madhavaram | /about/ |

**More sitelinks** (title 25 max, each description line 35 max, every URL unique)
| Title | Line 1 | Line 2 | URL |
|---|---|---|---|
| Washing Machine Faults | Draining, leaking, noise, errors | Tell us the symptom | /#services |
| What We Put in Writing | Written estimate and warranty | Terms confirmed on your invoice | /#why |
| Front-Load Repair | Round door at the front | Repairs done at your home | /#types |
| About Our Business | Independent repair business | Udyam-registered, Madhavaram | /about/ |

Use 4 to 6 live at a time. Mobile shows about 2 to 4, so put the strongest first: Our Services, How a Repair Works, Contact Us, then Washing Machine Faults. For ad groups B and C, add an ad-group-level sitelink for that machine type (Front-Load Repair or Top-Load Repair, pointing to `/#types`). Use the description line "Loads through a lid on top" for top-load.

**Callouts**
- Open 7 Days, 9 AM to 5 PM (25)
- Home Visits in Chennai (22)
- Approve Before We Repair (24)
- Written Estimate (16)
- Call or WhatsApp (16)
- Front-Load and Top-Load (23)

**Structured snippets** (3 to 10 values each, 25 characters max per value)
- Snippet 1, header "Service catalog": Washing machine repair (22), Front-load repair (17), Top-load repair (15), Home diagnosis (14), Written estimate (16), Fault checking (14)
- Do not make a "Types" snippet. Google needs at least 3 values and you now repair only front-load and top-load, so Snippet 1 covers both.
- Snippet 2, header "Neighborhoods" (near your base, 10 values): Madhavaram, Perambur, Kolathur, Ambattur, Villivakkam, Korattur, Manali, Red Hills, Vyasarpadi, Kodungaiyur
- Snippet 3, header "Neighborhoods" (rest of Chennai, 10 values): Anna Nagar, Tondiarpet, Royapuram, Thiruvottiyur, Mogappair, Padi, Purasawalkam, T Nagar, Adyar, Velachery
- Neighborhood snippets read as a promise. Only list areas you are happy to visit, and swap in your own. One snippet of each header can show at a time, so run Snippet 2 first.
- Do not use header "Brands". You do not publish brand claims, and the site says you are independent.
- Only washing machine values in Snippet 2. AC, RO, fridge, dishwasher and microwave repair are on the site, but adding them dilutes a washing machine campaign.

**Location asset**: link a Google Business Profile with the address No.35, 2nd Main Road, Sivasakthi Nagar, Madhavaram, Chennai 600060. Verification must match this exact address.

**Business name**: Appliance Repair Chennai (24)

**Do not add**: price assets, promotion assets, review or rating assets. You have no published prices, offers or verifiable reviews, and invented ones breach the Misrepresentation policy.

## 7. Image and logo assets

- **Logo**: export the site logo as a square (1:1) PNG, at least 128 x 128 px, and a landscape (4:1) version if you want one. Use the favicon artwork as a starting point.
- **Images** (optional for Search, needed for Performance Max or Demand Gen later): use the site's illustrations from `src/assets/images/`, cropped to 1.91:1 (landscape) and 1:1 (square). All of them are AI-generated illustrations, so keep the same on-image honesty as the site: do not present them as photos of your technicians or customers.
- **Prompts for new AI images**: see section 7b.
- **Better later**: real photos of your own technicians and tools, with permission. They convert better than illustrations.

## 7b. Image prompts (AI image generator)

Sizes to upload: landscape 1200 x 628 (1.91:1), square 1200 x 1200 (1:1), portrait 960 x 1200 (4:5). Generate each at the largest size, then crop. Keep the subject in the centre 60% so every crop works.

**Style block (paste at the end of every prompt):**
`Flat vector illustration, clean shapes, soft shadows, friendly and professional. Colour palette: deep navy #0F2233, marigold yellow #F4B52E, mid blue #3B82B8, light blue #DCEAF3, warm cream background. No text, no letters, no logos, no brand names, no watermark, no stock-photo realism, no extra fingers or distorted hands.`

1. **Home visit (hero)**
`A friendly technician in a plain navy uniform kneeling beside a front-load washing machine in a bright home laundry corner, holding a small torch and looking at the back of the machine. Plain machine with no brand markings. Calm, trustworthy mood. Subject centred, plenty of empty space around it.` + style block

2. **Front-load close-up**
`A front-load washing machine with the round door open and a light blue glow inside the drum, a small tool bag and a torch on the floor beside it, simple cream wall behind. Plain machine, no logos or text on the panel.` + style block

3. **Top-load close-up**
`A top-load washing machine with its lid open, a technician's hand holding a screwdriver near the control panel, a clean tiled floor. Plain machine, no logos or text on the panel.` + style block

4. **Estimate and approval**
`A homeowner and a technician standing beside a washing machine, the technician showing a blank clipboard to the homeowner, who is nodding. Warm, reassuring mood. Faces simple and friendly, no text on the clipboard.` + style block

5. **Fault: leak**
`A washing machine with a small puddle of water on the tiled floor in front of it and a worried expression implied by a question mark icon above it (icon only, no letters). Bright, simple home laundry area.` + style block

6. **Fault: not spinning or noisy**
`A top-load washing machine with small wavy motion lines around it showing vibration, and a musical-note-free sound-wave icon beside it. Simple home laundry area, no text.` + style block

7. **Square for logo-style tile**
`A centred round washing machine porthole window in light blue with a marigold yellow ring, small white bubbles and a wave of blue water at the bottom, on a plain deep navy background. Flat, minimal, no text.` (Style block, but background navy.)

### 7c. Short prompts for Google Ads' own image generator

Use these in Google Ads: Assets, Images, then the AI image option (Asset Studio, "Generate images"). Its prompt box is short, and you pick the aspect ratio there (landscape, square, portrait). Generate several per prompt, keep the best, and check the "Style" options if shown (choose illustration or flat, not photo).

Paste one at a time:
1. `Flat illustration of a technician kneeling beside a front-load washing machine in a bright home laundry corner, holding a torch. Navy, yellow and light blue colours. No text, no logos.`
2. `Flat illustration of a front-load washing machine with the round door open and a soft blue glow inside. Plain machine, no brand marks, no text.`
3. `Flat illustration of a top-load washing machine with the lid open and a screwdriver beside it, clean tiled floor. No text, no logos.`
4. `Flat illustration of a homeowner and a technician beside a washing machine, the technician showing a blank clipboard. Friendly and calm. No text.`
5. `Flat illustration of a washing machine with a small puddle of water on the floor in front of it, bright home laundry area. No text.`
6. `Flat illustration of a washing machine porthole with a yellow ring, white bubbles and blue water, on a plain navy background. No text.`

If a result has text, a logo, a brand mark, a distorted hand or a semi-automatic twin-tub machine, discard it. Use the Reference or "Edit" option, if Google offers it, to fix small flaws, or regenerate. Google may add its own AI-generated label to these images. Keep the site's "AI-generated illustration" notice too.

**Rules for ad images**
- Do not show a real brand, a manufacturer logo or a branded uniform.
- Do not show a technician's face as if it is a real employee. These are illustrations, and you should say so on the landing page, which the site already does.
- No text or phone numbers inside the image. Google limits text overlay, and the ad text already carries it.
- No before and after pairs, no fake star ratings, no "50% off" badges.
- One idea per image. No collages and no split screens.
- Check each result for warped hands, odd faces and wrong machine types. Reject a prompt result that shows a semi-automatic or twin-tub machine, since you don't repair them.

## 8. Policy guardrails for all ad text

- No superlatives you cannot prove: best, #1, cheapest, fastest, guaranteed.
- No arrival-time promises, for example "30 minutes". The site only says same-day when slots allow.
- No "authorised service centre", "official" or brand names in the ad text.
- No prices or "free" offers unless you publish them on the landing page first.
- Phone number in the ad must match the site. It is +91 74484 15515 in both.
- Keep the landing page promise identical to the ad promise: diagnosis first, approve before repair, hours 9 AM to 5 PM.
- Final URL domain must match the display URL domain. Confirm your live domain before launch.

## 9. First two weeks

1. Launch ad groups A and E first. Add B and C once A has traffic.
2. Day 3: read the search terms report and add negatives.
3. Day 7: pause headlines that Google rates "Low" and replace them.
4. Day 14: check cost per call. If calls are cheap but not turning into repairs, tighten with exact match and a higher max CPC cap on Ad group E.
