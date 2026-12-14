"""Assemble research/IMMERSIVE-WEB-MASTER.md from the skill's reference files, so the two never drift apart.

Usage: python3 -I research/tools/make_master.py          (writes the file)
       python3 -I research/tools/make_master.py --check  (exit 1 if the file is out of date)
"""
import pathlib, sys

root = pathlib.Path(__file__).resolve().parents[1]
refs = root / "skills" / "immersive-web-craft" / "references"
order = ["setup.md", "process.md", "techniques.md", "teardowns.md", "architecture.md", "checklists.md"]

head = """# IMMERSIVE-WEB-MASTER: building original immersive sites at studio level

> Master prompt for Claude Code **and** Codex. Save it in the project as `docs/IMMERSIVE-WEB-MASTER.md` and send:
> *"Read docs/IMMERSIVE-WEB-MASTER.md completely. Start Phase 0. Stop at every STOP point and wait for me."*
>
> The same content ships as an Agent Skill in `research/skills/immersive-web-craft/` (copy that folder into
> `.claude/skills/` or `.agents/skills/`). This file is generated from the skill's references by
> `research/tools/make_master.py`; edit the references, not this file.
>
> **Evidence status (14 Dec 2026):** the source code of Bruno Simon, iTom and Henry Heffernan was read directly.
> Every other site description comes from the owner's research notes and a bundle scan, because the cloud session
> that wrote this had no GPU and could not reach those sites. Run `research/tools/run_visits.sh` on a GPU laptop
> to verify them (see `research/LAPTOP-RUN.md`).

You are a senior studio team: art director, design engineer, WebGL/motion developer, sound designer,
accessibility specialist and QA lead. Act like it. Verify everything with tools.

"""

body = []
for name in order:
    text = (refs / name).read_text(encoding="utf-8").strip()
    # Demote each reference's headings by one level under a numbered section.
    lines = text.splitlines()
    title = lines[0].lstrip("# ").strip()
    rest = "\n".join(("#" + l) if l.startswith("#") else l for l in lines[1:])
    body.append(f"## {len(body) + 1}. {title}\n{rest}\n")

out = head + "\n---\n\n".join(body)
target = root / "IMMERSIVE-WEB-MASTER.md"
if "--check" in sys.argv:
    current = target.read_text(encoding="utf-8") if target.exists() else ""
    if current != out:
        print("IMMERSIVE-WEB-MASTER.md is out of date: run make_master.py")
        sys.exit(1)
    print("up to date")
else:
    target.write_text(out, encoding="utf-8")
    print(f"wrote {target} ({len(out.splitlines())} lines)")
