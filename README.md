# Bates Operations website

Static HTML, published by the existing Netlify batesops project from main at batesoperations.com. No build step. Hosting configuration and existing form transport are unchanged.

## Current focus

GC prequalification/onboarding document organization for small commercial electrical subcontractors. The GC Document Gap Review covers one contractor, one GC request, a requirements checklist, evidence/gap tracker, file index, handoff and one clarification/revision cycle. Confirm scope, price and delivery date after reviewing the request. The earlier $149 roofing HazCom pack remains separately scoped and optional. Roofing articles and original URLs are preserved.

## Pages and accuracy

- index.html, gc-document-gap-review.html: current audience and offer.
- gc-document-gap-review-sample.html: fictional demonstration, never customer proof.
- contact.html: same registered hazcom-request Netlify form name and submission/error handling; new review, trade and deadline fields. Keep the form name until notification routing is deliberately migrated. No sensitive file uploads or checkout.
- faq.html, about.html, llms.txt: current business facts and responsibilities.
- resources.html and five roofing articles: retained educational library.
- hazcom-update-pack.html and hazcom-sample.html: separate optional roofing document service and fictional sample.

The client verifies facts, approves records and controls submission. Professional safety, training, legal and insurance judgments are outside the administrative review. No approval or compliance guarantees.

## Chat

assets/chat.js contains built-in answers. netlify/functions/chat.mjs contains the same current business facts for the existing optional AI fallback. Keep both aligned with the pages. No model, credentials, dependencies or hosting settings changed. Unmatched questions use the existing optional API or a handoff to Brianna.

## Inquiry verification

Preserve existing Netlify form registration and notifications. Preview registration and browser validation can be checked without sending an inquiry. Receipt in the business inbox must be verified separately with an authorized test; do not claim it has been tested from registration alone.
