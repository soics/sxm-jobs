# Where SXM Jobs listings come from (audit flaw A7)

Written on 14 Dec 2026 for Myths. **This is not legal advice.** We have not read each site's terms of use. Before the site grows or moves to its own domain, Myths should read the terms of the big sources below (LinkedIn, Indeed, HelloWork, France Travail) himself, or ask someone qualified.

## What we copy and what we link to
For every vacancy we keep only short facts: the job title, the employer, the area, the pay as written, the hours, the dates and how to apply. We do not copy the full ad text. Every job page links to the original posting and says when we last saw it live. Job seekers apply on the original site or through the employer's own channels, never through SXM Jobs.

## Sources (open listings on 14 Dec 2026)
| Source | Open listings | How we use it | Notes |
|---|---|---|---|
| nesc.sx (Sint Maarten's National Employment Services Center) | 105 | Title and posting link from the public sitemap; the employer is hidden behind a login | Shown as "Posted through NESC (employer not named)". We never read the application, education or experience sitemaps, which hold other people's data. |
| candidat.francetravail.fr (France Travail) | 53 | Short facts and the offer number; link to the offer | Public offers for commune 97150. |
| A WhatsApp job group | 14 | Short facts and the contact the post gives | Named generically. Each post drops off 14 days after we last saw it. Posts with no employer name are marked "Unverified", carry a safety note and get no JobPosting markup. |
| linkedin.com | 12 | Short facts; link to the public job page | Found through LinkedIn's public guest job search. |
| wyccf.org, sxm-placement.com, diviresorts.com, mhf.sx, smyc.com, seaviewbeachhotelstmaarten.com, philipsburgpharmacy.com, sxmairport.com, com-saint-martin.fr | 33 | Short facts; link to the employer's own posting | Employers' and placement agencies' own career pages. |
| emploi.fhf.fr (Fédération hospitalière de France) | 8 | Short facts; link to the posting | Vacancies at the Marigot hospital. |
| to.indeed.com, hellowork.com, samsic-medical.com, jobs-sxm.com, worksxm.com, caribbeanjobs.com, stmaartennews.com | 16 | Short facts; link to the posting | Indeed links cannot be checked by script (Cloudflare), so they are checked in a browser or left as they are. |

## Businesses ("places to ask")
- INSEE Sirene register (French side): Licence Ouverte. Credited in the footer.
- OpenStreetMap: ODbL. Credited in the footer.
- "Checked" businesses: a public contact we confirmed on the business's own website or official listing.

## Removal requests
A request to remove or fix a listing becomes a `hide` (or a corrected field) row in `data/overrides.tsv` in the same week. The footer and the Terms page give the Instagram contact and the `CONTACT_EMAIL` address (still a placeholder: Myths has to choose the address).

## Decision for Myths
By default (AUTOPILOT section 3) unnamed WhatsApp listings stay published with an "Unverified" badge and a safety note. The other option is to hold them back until someone confirms the employer. Tell us which you prefer.
