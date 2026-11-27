# Sarwar Hossain — Personal Portfolio Homepage

A responsive static portfolio website built with HTML, CSS, and vanilla JavaScript. No framework, package manager, database, or build step is required.

## Preview locally

1. Extract the ZIP if you received the packaged version.
2. Open `index.html` in a modern browser.
3. For best testing (and to avoid local browser restrictions), run a local static server from this folder, for example:

   ```bash
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

## Upload to `lab.devsarwar.site`

Upload the *contents* of this folder to the document root assigned to `lab.devsarwar.site`, keeping the folder layout unchanged:

```text
index.html
preview-reference.png
assets/
  css/style.css
  js/main.js
  images/...
```

The images, stylesheet, and JavaScript are referenced with relative paths, so the site works in a subdomain document root. Keep the `assets` folder beside `index.html`.

## Before publishing

Some content is still sample/demo content and should be personalized:

- Replace the sample testimonials and names with genuine client feedback (the page labels them as samples).
- Verify the phone number and email address in `index.html`.
- Add the exact URLs for your Facebook, YouTube/Tech Analysis, GitHub, LinkedIn, and X accounts. Social buttons currently show a reminder toast until you add their real URLs.
- Add a CV PDF at `assets/cv/Sarwar-Hossain-CV.pdf` and update the CV button in `index.html` (it currently displays a setup reminder instead of linking to a missing file).
- The project demo links are starter paths: `/esp32-control/`, `/smart-clock/`, `/robot-car/`, `/pcb-design/`, `/electrohub/`, `/portfolio-demo/`, `/electronics-learn/`, and `/web-experiments/`. Upload the corresponding projects to those paths or change each link in `index.html`.
- Confirm the study/education timeline and achievement details are current.

## Contact form

The contact form uses a `mailto:` link to open the visitor's default email application. It does not send or store the form on a server. For a true web-submitted form, connect a backend or trusted form service before publishing.

## Main files

- `index.html` — page structure and content
- `assets/css/style.css` — styling, layout, hover states, and responsive breakpoints
- `assets/js/main.js` — mobile menu, active navigation, testimonial controls, toast messages, and mailto form handling
- `assets/images/` — hero portrait and eight project preview images
