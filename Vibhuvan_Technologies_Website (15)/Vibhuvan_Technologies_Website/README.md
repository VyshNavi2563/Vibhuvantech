# Vibhuvan Technologies Website

A responsive, multi-section corporate website using the supplied Vibhuvan Technologies logo and a premium navy-and-gold visual identity.

## Project structure

- `index.html` — website content and page structure
- `assets/css/style.css` — responsive styling, layout and animations
- `assets/js/main.js` — mobile navigation, scroll reveals, active navigation and enquiry form
- `assets/images/vibhuvan-logo.png` — logo supplied for this project

## Preview locally

1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For best results, use a local development server (for example, VS Code Live Server).

## Before publishing

1. Confirm the official domain and update page metadata if needed.
2. In `assets/js/main.js`, replace `hello@vibhuvantech.com` with the official monitored enquiry email.
3. Update the email address in `index.html` in the contact section and footer to match.
4. Connect the form to a real form backend (such as your hosting provider's form handler, Formspree, or a custom API). The current form validates fields and opens the visitor's email application; it does not store submissions on a server.
5. Add the confirmed company address, phone number, social links, legal details and privacy policy.
6. Review all service descriptions and ensure they match the services your company is ready to deliver.
7. Add a privacy notice and consent language if you collect personal information or resumes.

## Deployment

Upload the contents of this folder (not the ZIP file itself) to the website's document root, commonly `public_html`, using your hosting file manager or FTP. Ensure `index.html` is in the document root.

## Service vertical names

1. Vibhuvan Research & Publications
2. Vibhuvan Learning & Academy
3. Vibhuvan Careers & Project Hub
4. Vibhuvan AI & Automation Studio
5. Vibhuvan Business Growth Solutions
6. Vibhuvan Digital & IT Solutions


## Member portal and Google Sheets

The website includes a Member Portal section. Follow `GOOGLE_SHEETS_SETUP.md` and the `google-apps-script` folder to connect account registrations to your own Google Sheet. Replace the sample iframe URL in `index.html` after deploying the Apps Script web app. The first login screen is only an email/mobile record lookup, not secure identity verification; enable OTP authentication before using login to protect private data.


## Vishnu chatbot

A floating website chatbot named Vishnu is included. It provides guided FAQ answers about Vibhuvan's services, member registration, careers, AI solutions and contact options. This first version is a client-side scripted assistant; it is not connected to a live AI model or human support inbox. Do not collect passwords or sensitive information through the chat.
