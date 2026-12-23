# Choose an address when the app is ready to share

Bring this up proactively once a local preview works and the owner wants to publish, before finalizing production sign-in callbacks, invite links or a domain purchase. For a local-only request keep working locally. For an already chosen address, verify it and skip the question. Never require a domain to preview an app.

## Keep the first choice simple

Check audience and privacy separately. A private repository or obscure address cannot protect personal data. Offer the shortest sensible Worker name on the owner's existing account subdomain. Check the actual account and URL before presenting a working link. If unknown, mark the example as illustrative.

> “We can use the free Cloudflare link now and change it later. Do you want to keep that, use a domain you already own, or see what a new one would cost?”

Follow the owner's intent. If the owner already asked for the quickest free deployment and authorized the audience, use the included address and mention that a custom name can come later. If they are undecided, keep the preview available. Skip sales prompts, unfamiliar acronyms, unnecessary checkout and repeated questions. Never assume a payment or a public audience is authorized.

1. **Included address.** For personal or hobby use, offer `https://<worker>.<account>.workers.dev` if enabled. Use the actual verified address after publishing. Do not rename the account subdomain to improve one URL. Keep other apps intact. Verify free-plan capacity for this app before recommending an upgrade.
2. **Existing domain.** Ask only for the missing hostname. Verify ownership, active zone and account, and inspect current DNS and routing first. Prefer an unused subdomain such as `calls.example.com`. Avoid replacing an existing website, CNAME, mail settings or zone nameservers. A DNS migration needs a separate plan and explicit authorization. Offer the included address while waiting. No registrar transfer is required just to attach an eligible subdomain.
3. **New domain.** Ask for the preferred name and budget only when needed. Use the owner's authorized registrar tools or dashboard. For a private idea, avoid sending sensitive candidate names to external services without consent. Return a short list of available options with checked registration and renewal prices in the same currency. If pricing cannot be checked, say so. Recheck the exact spelling and price immediately before registration. Disclose term, taxes or fees, renewal schedule, auto-renewal and the owning account. Obtain explicit approval for the exact transaction before any charge. Let the owner complete private registration details, terms and payment in the provider UI. Check pending orders before retrying. Do not create tokens or buy upgrades just to automate a single checkout.

## Connect and verify

- Use the supported dashboard, provider integration or API for the verified Worker. Attach the selected hostname as a Worker Custom Domain on the correct active zone. Use project configuration where supported. Reconcile dashboard changes with future deployments. Check that DNS resolves and the issued HTTPS certificate is valid. Explain that hostnames may be publicly discoverable even if the app is private.
- Set the final application origin, allowed origins, production authentication URL and exact OAuth callback URLs. Check provider domain eligibility before promising that an address supports a live integration. Keep local development callbacks separate. Update invite links, canonical links, redirects, cookies and cross-origin checks. Never trust arbitrary request hosts.
- Test HTTPS, home, deep links, API, sharing, sign-in and sign-out, denied access and the primary task. Test the old address, Workers preview URLs and the default hostname for alternate access. For a protected app enforce the same access everywhere or restrict unused routes. If the previous URL is safe, preserve it during cutover. Do not disable a working route before verifying recovery. Verify again after a redeploy.
- Return one canonical link and one short description of costs, renewal responsibility and any pending activation. Keep a safe rollback path. Stop at the last verified state if access, ownership, price or certificate status is unresolved. Never claim propagation or a purchase on the basis of a submitted form alone.

Use the current [Workers plans](https://developers.cloudflare.com/workers/platform/pricing/), [included hostname](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/), [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [registrar guide](https://developers.cloudflare.com/registrar/get-started/register-domain/), [availability and price checks](https://developers.cloudflare.com/registrar/registrar-api/) and [Google redirect requirements](https://developers.google.com/identity/protocols/oauth2/web-server).

## Capacity check

As of 23 December 2026, Workers Free allows 100,000 dynamic requests per day and 10 ms CPU per invocation. Static asset requests are free. The paid Workers plan starts at US$5 monthly. [D1 Free](https://developers.cloudflare.com/d1/platform/pricing/) separately allows 100,000 row writes per day. Recheck current pricing and actual use before launch. A thousand calendars refreshed every 15 minutes would already imply 96,000 refreshes a day before index writes, leases, retries and sign-in activity. Measure CPU, write counts, lag and provider quotas. Never upgrade automatically.

If an existing DNS record conflicts, keep it and offer a verified unused subdomain or the included address. If the price or renewal changes, discard the prior approval, show the new total and obtain a new decision. Neither case requires interrupting local work.
