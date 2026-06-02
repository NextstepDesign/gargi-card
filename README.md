# Gargi Chandane E-Visiting Card

Static installable web app for sharing Gargi Chandane's contact details.

## Run locally

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Android web-app shortcut

On Android Chrome:

1. Open the deployed URL.
2. Tap the browser menu.
3. Choose **Add to Home screen** or **Install app**.

The PWA manifest, service worker, and shortcut entries are included in:

- `manifest.webmanifest`
- `sw.js`
- `assets/icon.svg`

## Contact sharing

- QR code encodes the vCard payload for phone contact import.
- `gargi-chandane.vcf` downloads the contact directly.
- WhatsApp links open a prefilled message.
- NFC tags can be written with the vCard text or with the deployed URL.
