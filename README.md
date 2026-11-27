# SecondLook

A mobile-styled web prototype created for the **Digital Resilience** UI/UX Design Competition under the track **Think Before You Click: Spotting Fake News and Scams**.

## About the Project

Most people do not fall for fake news or scams because they do not know better. They fall for them because an urgent SMS or a forwarded WhatsApp message makes them rush in the first few seconds. 

SecondLook is built around taking a five-second pause before tapping. It lets you check suspicious links and forwards, spot edited screenshots, practice with real scam examples, and follow a clear checklist if you already clicked something you shouldn't have.

## The 7 Screens

1. **Welcome** - Intro screen explaining the idea, with quick buttons to start checking or jump straight to SOS recovery.
2. **Quick Check** - Paste any link, SMS, or WhatsApp forward to check it on-device, or test three built-in examples (a fake bank link, a viral school closure rumor, and an official exam portal). Includes a URL breakdown and a copyable polite reply for family group chats.
3. **Screenshot Lab** - Shows how fake bank transfer receipts, cropped notices, and scam giveaway posts are edited, with a toggleable X-Ray view and clickable pins.
4. **Shield & Vault** - Simple safety toggles, a hidden Family Code-Word to verify urgent cash requests from hijacked accounts, and quick-copy links for real local banks and government sites.
5. **Spot the Hook** - A 3-round chat simulator (SMS, WhatsApp, and Instagram DM) where you tap the suspicious part of a message to test your instincts.
6. **Threat Radar** - A list of active local scam patterns filterable by WhatsApp, SMS, and Social, with a button to test each example inside Quick Check.
7. **Already Clicked? (SOS)** - A recovery checklist that changes depending on what happened (tapped a link, shared an OTP/card, or installed an `.apk` file), along with local reporting contacts like Sri Lanka CERT (101).

## Desktop Controls

When viewing the prototype on a laptop or desktop, the app sits inside a phone frame with a screen menu on the left:

- Press **`1` - `7`** to jump directly between screens.
- Press **`C`** to hide the side menu for clean screenshots.
- Changes made to guard switches, the family code-word, drill scores, and SOS checkboxes are saved locally in `localStorage`.

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Build for deployment (outputs to `dist/`):
   ```bash
   npm run build
   ```


## Tools Used

Built with React, Vite, Tailwind CSS, and Lucide icons. AI tools were used to get info on how the most scams work.
