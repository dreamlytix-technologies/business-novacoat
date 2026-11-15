# novacoat.co.in: Moving the domain to Railway

**Date:** 2026-11-15
**Status:** In progress. The site runs on Railway, but the domain still points to Vercel.

## Railway (project `live-projects`, service `novacoat.co.in`)

- The service is **Online** and deploys automatically from GitHub `main`.
- The variables `VITE_WEB3FORMS_KEY` and `VITE_GA_MEASUREMENT_ID` are set.
- Custom domains have been added on port **8080 (caddy)**. Both show "Waiting for DNS update".
  - The custom domain limit for the plan has now been reached.

| Domain | Type | Name | Value |
|---|---|---|---|
| novacoat.co.in | CNAME (ALIAS at root) | `@` | `n0r7pg1m.up.railway.app` |
| novacoat.co.in | TXT | `_railway-verify` | `railway-verify=16d6e30c7d91e375c7244b9cee34cc22903e0a78dab4085000e46f6e3500f1c7` |
| www.novacoat.co.in | CNAME | `www` | `pkih9ekv.up.railway.app` |
| www.novacoat.co.in | TXT | `_railway-verify.www` | `railway-verify=d586d3c73f415fc38297552fe6c01d135252b49666a7a7fb3c9fa14e3ebf7109` |

`www` was re-added in Railway today, so its CNAME target changed from the earlier `62hp5mjg.up.railway.app` to `pkih9ekv.up.railway.app`. The `www` TXT value is the same as before.

## Key finding: DNS is not served by Hostinger

The domain is registered at Hostinger, but its **nameservers are `ns1.vercel-dns.com` / `ns2.vercel-dns.com`**. So the records edited in Hostinger's DNS zone have **no effect**. Live DNS lookups (via 1.1.1.1) show:

| Name | Live answer |
|---|---|
| NS | ns1/ns2.vercel-dns.com |
| novacoat.co.in A | 216.198.79.65, 64.29.17.65 (Vercel) |
| www A | 216.198.79.1, 64.29.17.1 (Vercel) |
| MX | mx1/mx2.hostinger.com (email works) |

## Options

1. **Switch the nameservers to Hostinger.** First put the 4 Railway records plus the 9 email records into Hostinger's zone, then change the nameservers. The change takes up to 24–48 h to spread. Vercel keeps serving the old site in the meantime, so there's no outage.
2. **Keep Vercel DNS.** Remove the domain from the Vercel project, then add the 4 Railway records in Vercel → Domains → novacoat.co.in → DNS records. This needs a Vercel login.

## Done: nameservers switched to Hostinger (option 1)

1. Added the 2 missing `www` records to Hostinger's DNS zone. The root records (ALIAS `@`, TXT `_railway-verify`) were already there with the correct values.
2. Changed the nameservers in hPanel to "Use Hostinger nameservers", which are `ns1.dns-parking.com` / `ns2.dns-parking.com`. Hostinger says it can take up to 24 h.

Final Hostinger zone (13 records):

| Type | Name | Content | TTL |
|---|---|---|---|
| ALIAS | `@` | `n0r7pg1m.up.railway.app` | 14400 |
| TXT | `_railway-verify` | `railway-verify=16d6e3…f1c7` | 14400 |
| CNAME | `www` | `pkih9ekv.up.railway.app` | 300 |
| TXT | `_railway-verify.www` | `railway-verify=d586d3…7109` | 300 |
| MX | `@` | `mx1.hostinger.com` (5), `mx2.hostinger.com` (10) | 14400 |
| TXT | `@` | `v=spf1 include:_spf.mail.hostinger.com ~all` | 3600 |
| TXT | `_dmarc` | `v=DMARC1; p=none` | 3600 |
| CNAME | `hostingermail-a/b/c._domainkey` | `hostingermail-a/b/c.dkim.mail.hostinger.com` | 300 |
| CNAME | `autodiscover`, `autoconfig` | `autodiscover/autoconfig.mail.hostinger.com` | 300 |

Verified by querying `ns1.dns-parking.com` directly:
- `novacoat.co.in` → `153.52.255.38`, the same IP as `n0r7pg1m.up.railway.app`.
- `www` → CNAME `pkih9ekv.up.railway.app`.
- Both `_railway-verify` TXT values are correct.
- MX → Hostinger, so email is unaffected.

Public resolvers (8.8.8.8) still returned the Vercel nameservers right after the change. This is expected because of caching (NS TTL up to 6 h, sometimes up to 24 h). Until it updates, visitors keep seeing the old Vercel deployment, so there's no outage. Once it updates, Railway's two domains turn green and HTTPS certificates are issued automatically.

## Still to do after DNS

- `vercel.json` headers don't apply on Railway. A `Caddyfile` with the same security and cache headers is needed.
