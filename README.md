# Bates Operations website

Static HTML, published by Netlify from main at batesoperations.com. No build step.

## Current focus

The AI product image QA batch check for studios: $149 for one batch, up to 50 stills, maximum 15 SKUs. Each file is compared with the approved product reference and returned as Pass, Flag, or Reject per filename, with severity, the difference seen, and the next step.

## Pages

- index.html: homepage, in the order world, cost, contrast, batch check, sample, not included, one call to action
- services.html: the batch check as the one lead offer, plus the intake questions
- who-its-for.html: the three best fits (labeled products, marketplace listing sets, apparel) and what is compared for each
- sample.html: the fictional bottle sample (Oat Wash became Oak Wash, 250 mL became 200 mL)
- faq.html: fifteen questions with FAQPage schema
- intake.html: the request Netlify form, which posts to thanks.html
- sample-report.html, sample-report.pdf, guide.html: earlier pages, still live but not in the main menu
- privacy.html, thanks.html, 404.html
- llms.txt: plain summary for AI search tools

## Parked

The earlier contractor site is restored in parked/contractor-site/. Nothing links to it, robots.txt disallows it, and netlify.toml returns a 404 for /parked/*, so it is kept but not served. Old contractor addresses still redirect to the home page.
