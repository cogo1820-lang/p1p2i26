# Summit Roofing Co. — Landing Page (static export)

A static export of the roofing contractor landing page built in Muse:
a two-block neighborhood hero with perspective (larger front row overlaying
the back row, street between them), mountains / pine treeline / clouds with
slow CSS parallax, coupon-style offers with white dashed borders, a
"What we do" services section over a roofers-on-site illustration with the
services panel nested on the right, a testimonial slider over a
mountain-and-trees landscape band, and an inquiry form.

> **Placeholder content:** "Summit Roofing Co.", the phone number
> **(555) 010-ROOF**, and the service area "Serving the Denver metro &
> Front Range" are placeholders — no real business details were supplied.
> The three testimonials are **samples**, labeled as such on the page, and
> should be replaced with real customer reviews before public use.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The page markup and copy |
| `styles.css` | All styling, including the parallax scene animation |
| `script.js` | Service-card preselection, testimonial slider, inquiry form |
| `assets/clouds.svg` | Hero/testimonial cloud layer |
| `assets/mountains.svg` | Mountain ridge layer |
| `assets/forest.svg` | Pine treeline layer |
| `assets/roofs.svg` | Two-block neighborhood (houses, garages, driveways, street) |
| `assets/workers.svg` | Roofers-on-site illustration behind "What we do" |
| `README.md` | This file |

Everything is plain UTF-8 text — no build step, no dependencies, and no
hotlinked images. The only external request is an optional Google Fonts
stylesheet (Archivo) in `index.html`; the page falls back to system fonts
and works fully offline without it.

## Preview locally

Open `index.html` directly in a browser — the relative asset paths work
from `file://`. Or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish with GitHub Pages

1. Push these files to the repository root (so `index.html` is at the top).
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**, select
   your default branch and the `/ (root)` folder, and save.
4. GitHub will publish the page at
   `https://<username>.github.io/<repository>/` within a minute or two.

## The inquiry form in this static export

The live Muse page saves form submissions to its backend, where the owner
can read them. **This static export has no backend, so the form cannot
save submissions to the Muse backend — or anywhere else.** Nothing a
visitor types is transmitted or stored by this page.

Instead, on submit the form:

1. Validates the name and contact fields (with inline error messages).
2. Shows a confirmation explaining that nothing has been sent yet.
3. Offers an **"Open email draft"** button — a `mailto:` link pre-filled
   with the visitor's name, contact, chosen service, and message — so the
   inquiry can be sent from the visitor's own mail app.

To make that draft address itself to the business, set `INQUIRY_EMAIL` at
the top of `script.js`:

```js
const INQUIRY_EMAIL = "hello@yourroofingco.com";
```

(Left blank, the draft opens with an empty To: field.) If you'd rather
collect submissions properly, point the form at a form service
(e.g. Formspree, Netlify Forms) by replacing the submit handler in
`script.js` with a POST to that endpoint.

## Customizing

- **Business name / phone / service area:** search-and-replace
  `Summit Roofing Co.`, `(555) 010-ROOF` (and its `tel:5550107663` links),
  and `Serving the Denver metro & Front Range` in `index.html`. The phone
  also appears in the confirmation text in `script.js`.
- **Offers:** the four coupons in `index.html` (free inspection, free
  written estimate, seasonal tune-up, financing) — edit the copy and
  fine print to match real offers.
- **Services:** the six service cards in `index.html`; each card's
  `data-service` value must match an `<option>` in the inquiry form's
  service dropdown.
- **Testimonials:** replace the three sample quotes in `index.html` with
  real reviews and remove the "Sample" badges and the placeholder note
  above the slider.
- **Artwork:** the SVG layers in `assets/` can be edited in any text or
  vector editor. The parallax speeds and tile sizes live in `styles.css`
  (search for `para-`); keep travel distances as whole multiples of the
  layer's tile width so the loops stay seamless.

## Notes

- Responsive: phone-first layout; the services panel is full-width on
  phones (roof and workers visible above it) and ~70% wide on desktop.
- Accessible: labeled form fields, keyboard-operable slider (arrow keys,
  buttons, dots), swipe support, auto-advance that pauses on hover/focus,
  and all parallax/slider motion disabled under
  `prefers-reduced-motion`.
- Dark mode: page background/text follow `prefers-color-scheme`; the
  illustrated sections keep their daylight palette in both modes.
