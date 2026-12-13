# SXM Jobs

A free list of jobs and employers on the Dutch side of Sint Maarten. Jobs are grouped by type of work, sorted by pay, and each one says where and how to apply. It's updated weekly.

**Live site:** https://soics.github.io/sxm-jobs/

## How it works

- `data/jobs.tsv` is the single source. It has one row per job or employer, with these columns: `cat, title, employer, area, pay_raw, status, posted, source, apply, flags`.
- `python3 build.py` regenerates `index.html` and `jobs.csv`. Before building, it checks pay conversion and link handling with its own self-test.
- Pay is converted to US$ per month: hourly pay counts as 173 hours, and €1 counts as US$1.09. A blank `pay_raw` shows as "Ask employer".

## Add or fix a listing

Edit `data/jobs.tsv` (it's tab-separated), run `python3 build.py`, then commit.

If your business is missing, a listing is wrong, or you want a number removed, DM [@mv.lls](https://instagram.com/mv.lls) on Instagram.

Made by Myths.
