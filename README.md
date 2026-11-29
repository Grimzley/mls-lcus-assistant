# MLS LCUS Assistant

Plain HTML/CSS/JS, no build step.

## Files
- `index.html` – page layout
- `sections.js` – GR & OTR configuration
- `app.js` – lookup logic
- `styles.css` – styling
- `manifest.json`, `sw.js`, `icons/` – make it installable and work offline
- `images/logo.png` – any square image; it's cropped to a circle

## Editing boxes (`sections.js`)
Each section has `left`, `right` and `bottom` lists. Add or delete lines to add or remove boxes:

```js
{ numbers: ["91913-91915", "91921"] }    // shows the numbers
{ numbers: ["91935"], label: "Residue" } // shows "Residue" instead
```
Ranges like `"91976-91979"` include both ends. The box marked `catchAll: true`
(Section 6, bottom) gets every number that doesn't start with 919, 920 or 921.

## Running it
A service worker needs to be served over http(s), not opened as a file. To test locally:
```
python3 -m http.server 8000
```
then open http://localhost:8000. To use it on phones, host the folder on any static
host and use "Add to Home Screen" / "Install app".

After changing any file, bump `CACHE = "mls-lcus-v1"` in `sw.js` (e.g. to `v2`) so
installed copies update.
