# NiraForex website – deployment preparation

This package contains the existing Claude-generated static website, with a few safety changes for initial deployment preparation. The visual design and main page structure have been preserved.

## Included
- `index.html`, `style.css`, `app.js`, `logo.svg` – website frontend
- `data.json` – business configuration (intentionally contains blank contact/licensing fields and no exchange rates)
- `robots.txt`, `.nojekyll` – static-site hosting files

## Changes made for this preparation package
1. Removed the public `/admin` dashboard from the deployment package. The original dashboard uses a GitHub token entered in the browser. Do not put a GitHub token in frontend code, HTML, JavaScript, or a public repository. For now, update `data.json` directly through GitHub after carefully reviewing changes.
2. Removed the sample exchange rates and placeholder phone, WhatsApp, email, address, hours, and licence text. The site now displays an unavailable-rates message until real rates are configured.
3. Updated `robots.txt` so it no longer disallows `/admin/`, because the admin directory is not included.

## Mandatory checks before making the site public
- Confirm the exact legal business name and business model.
- Confirm which services the business is authorised to advertise and provide. Do not claim RBI authorisation, AD category, money-transfer capability, or other regulatory status unless verified with documentary evidence and the relevant authorised entity.
- Add only verified business phone, WhatsApp, email, physical address, opening hours, and regulatory disclosures.
- Add exchange rates only when the business has confirmed them, including a genuine update timestamp. Never present illustrative/sample rates as live rates.
- Review all service descriptions in `index.html` against the actual services and permissions. Remove any service the business cannot lawfully provide.
- Test all links, phone/email links, WhatsApp flow, calculator, and mobile layout after configuration.
- Configure the custom domain and HTTPS only after the domain is registered by the business owner.

## GitHub Pages notes
This is a static website and is suitable for GitHub Pages. Upload the contents of this folder to the root of the repository (so `index.html` is at the repository root), then enable GitHub Pages from the repository settings. Add the custom domain only after the domain owner has access to its DNS settings.

## Important security note
Everything in a public static website repository and everything delivered to a visitor's browser must be treated as public. Never place API keys, passwords, private tokens, customer documents, or other secrets in this project. GitHub Pages does not run private server-side code.
\n\n## Branding update\nThe supplied NiraForex wordmark has been cropped from the provided promotional artwork and added to the website header as `niraforex-brand.webp`. The source artwork is a promotional flyer, not a standalone logo file; this crop preserves the existing NiraForex name, airplane/swoosh motif and tagline.\n