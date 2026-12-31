# Devnix website
Static HTML, CSS and JavaScript. No backend, database or build step.

## Run locally
VS Code > Live Server on index.html, or `python -m http.server 8000`.

## Deploy with GitHub and Vercel
1. Unzip. On github.com choose New repository, name it `devnix-website`.
2. Choose "uploading an existing file" and drag in everything INSIDE the folder (index.html must be at the top level). Commit.
3. On vercel.com sign in with GitHub, then Add New > Project > Import `devnix-website`.
4. Framework Preset: Other. Leave Build Command and Output Directory empty. Click Deploy.
Later commits to GitHub redeploy automatically.

## Custom domain
1. Buy a domain from any registrar (or in Vercel).
2. In the Vercel project: Settings > Domains > Add your domain (add both the root and www).
3. At your registrar, create exactly the DNS records Vercel shows (normally an A record for the root and a CNAME for www).
4. Wait for "Valid Configuration". HTTPS is issued automatically.
5. In the HTML files, robots.txt and sitemap.xml replace `YOUR-DOMAIN.example` with your domain, uncomment the canonical/og:url lines, and change og:image to `https://yourdomain/images/og-image.jpg`. Commit.
6. Submit sitemap.xml in Google Search Console.

## Live site checklist
- [ ] Home, About, Services, Portfolio, Contact open directly and survive a refresh
- [ ] New logo in header, hero, footer and browser tab
- [ ] All eight portfolio filters
- [ ] "Enquire" buttons preselect the service
- [ ] WhatsApp enquiry from a real phone; "Send by email" opens your mail app
- [ ] Phone, email, Instagram and LinkedIn links
- [ ] Mobile menu on Android and iPhone
- [ ] Link preview when the address is shared in WhatsApp
