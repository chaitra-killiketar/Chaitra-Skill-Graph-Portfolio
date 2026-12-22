# Chaitra Killiketar — The Skill Graph Portfolio

A dependency-free personal portfolio built with semantic HTML, CSS and vanilla JavaScript. All resume content, project descriptions, certification names and contact links come from `Chaitra_Resume_0.2.pdf`.

## Run locally

Open `index.html` directly, or run a small local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` — semantic page content, dialogs, SVG illustrations and forms
- `src/styles.css` — responsive dark/light themes, layout and reduced-motion rules
- `src/main.js` — skill constellation, filters, project dialogs, form and Easter egg
- `Chaitra_Killiketar_Resume.pdf` — downloadable resume linked from the site

## Contact form delivery (Formspree)

By default, the form validates input and opens the visitor’s email application with a prepared message. Nothing is silently stored or claimed to be sent.

To deliver submissions without requiring a visitor’s email app:

1. Create a free account at Formspree and create a form.
2. Use `killiketarc@gmail.com` as the destination email and complete Formspree’s email confirmation.
3. Copy the endpoint Formspree gives you (it looks like `https://formspree.io/f/xxxxxxxx`).
4. Open `src/main.js`, find `const FORM_ENDPOINT = "";`, and paste your endpoint between the quotes.
5. Save and publish the updated website. The JavaScript automatically switches from the email-app fallback to an asynchronous POST request.

## Hidden features

- Press `~` (backtick/tilde key), click the footer signal label, or type `vector` outside form fields.
- In the terminal, try `help`, `whoami`, `projects`, `theme`, and `unlock`.

## Publishing

In the Kimi website preview card, click **Publish**. Publishing is separate from preview and manually makes the site public with a free `*.ok.kimi.link` URL. A custom subdomain can be set after publishing.
