# Suspected miscategorisations (B6)

Generated from `build.py` on 14 Dec 2026. A business is flagged as an agency when its name matches the rule `AGENCY` in `build.py` (intérim, placement, staffing, recrutement, recruit, temp agency, employment agency, Manpower, Adecco, Randstad). Agencies place people in many trades, so their category is a guess. Myths: review the list and fix any row with a `cat` override in `data/overrides.tsv`.

| Business | Side | Trust | Current category | Open jobs | Id |
|---|---|---|---|---|---|
| Actual (agence intérim, Saint-Martin) | fr | checked | Other work (was Health & caring; fixed 14 Dec) | 1 | `actual-group` |
| Actual Marigot (agence intérim) | fr | checked | Building & construction | 1 | `actual-marigot` |
| Adecco Saint-Martin / Saint-Barthélemy (agence intérim) | fr | checked | Sales, marketing & media | 4 | `adecco-saint-martin` |
| Bistrobiz (recrutement pour un établissement des Caraïbes) | fr | checked | Food, bars & kitchens | 1 | `bistrobiz` |
| Ergos (agence intérim) | fr | checked | Building & construction | 2 | `ergos-971-427` |
| Ixora Conseil (recrutement pour une entreprise de menuiserie aluminium) | fr | checked | Building & construction | 1 | `ixora-conseil` |
| Jober Group (recrutement pour une clinique de Saint-Martin) | fr | checked | Health & caring | 1 | `jober-group` |
| PROMAN Saint-Martin (agence intérim) | fr | checked | Hotels & guests | 5 | `proman-saint-martin` |
| Winsearch (cabinet de recrutement, poste à Saint-Martin) | fr | checked | Office, bank & money | 5 | `winsearch` |
| Adecco Dfa | fr | listed | Office, bank & money | 0 | `fr-33093054600263` |
| GCG (via Placement Network) | nl | checked | Office, bank & money | 3 | `gcg-via-placement-network` |
| Princess Juliana International Airport (via Placement Network) | nl | checked | Airport & aviation | 1 | `princess-juliana-international-airport-via-placement-network` |
| via Placement Network | nl | checked | Airport & aviation | 5 | `via-placement-network` |
| via St. Maarten Placement Network | nl | checked | Airport & aviation | 0 | `via-st-maarten-placement-network` |
