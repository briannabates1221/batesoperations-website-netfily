# Bates Operations website

Static website for the client onboarding documentation pilot. Netlify publishes the repository root without a build command.

## Preview and release

1. From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000` to review the pages. Local preview does not process form submissions.
2. Check that Netlify Forms detection is enabled before deploying. The `onboarding-pilot` form is detected at deploy time. Configure form notifications for the monitored business inbox.
3. On a deploy preview, submit a clearly labeled synthetic inquiry using a mailbox you control. Verify the confirmation page, the recorded submission, and inbox delivery. If preview submission handling is unavailable, repeat on production immediately after release and use the previous successful deployment to roll back if the lead path fails.
4. After release, check the homepage, sample, mobile navigation, contact form, and existing HazCom order support link.

The historical HazCom sample remains accessible at its old direct URL with a noindex header. The old sales route provides support for existing orders. The prior site can be recovered from the preceding deployment or Git history.
