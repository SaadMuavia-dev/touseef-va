# Touseef VA website

Static site (HTML/CSS/JS), no build step.

Pages: index (home + about + FAQ), services (+ pricing), contact (+ 404).

## Domain change
SEO tags use `https://touseef-va.vercel.app`. If your final domain is different, run in this folder:

    grep -rl "touseef-va.vercel.app" . | xargs sed -i 's#touseef-va.vercel.app#YOUR-DOMAIN.com#g'

## Contact form
EmailJS keys live in `assets/config.js` (public key only).
