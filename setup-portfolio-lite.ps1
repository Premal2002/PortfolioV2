# Lean AI-assistant setup for a portfolio repo (Windows PowerShell version).
# Run from the repo root:
#   powershell -ExecutionPolicy Bypass -File .\setup-portfolio-lite.ps1
# Existing files are NOT overwritten (new ones get a .new suffix).

$ErrorActionPreference = 'Stop'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

function Write-Config {
    param([string]$Path, [string]$Content)
    $full = Join-Path (Get-Location).Path $Path
    $dir = Split-Path $full -Parent
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    $target = $full
    if (Test-Path $full) {
        $target = "$full.new"
        Write-Host "exists, writing $Path.new instead"
    } else {
        Write-Host "created $Path"
    }
    # LF line endings and no BOM, so YAML frontmatter stays valid
    $text = ($Content -replace "`r`n", "`n").TrimEnd("`n") + "`n"
    [System.IO.File]::WriteAllText($target, $text, $utf8NoBom)
}

# ---------------------------------------------------------------
# AGENTS.md - shared rules (read by many AI tools)
# ---------------------------------------------------------------
Write-Config 'AGENTS.md' @'
# Portfolio

Personal portfolio website. Goal: fast, accessible, mobile-first, easy to update.

## Stack (EDIT ME)
- Framework: <Next.js | Astro | React+Vite | plain HTML>
- Styling: <Tailwind | CSS modules | plain CSS>
- Hosting: <Vercel | Netlify | GitHub Pages>

## Commands (EDIT ME)
- Dev: `npm run dev`
- Build: `npm run build`   (must pass before any commit)
- Lint: `npm run lint`

## Structure (EDIT ME)
- Projects data/content: `content/projects/` (or `src/data/projects.*`)
- Components: `components/` (or `src/components/`)
- Images: `public/images/` (WebP/AVIF preferred, max ~200KB each)

## Rules
- Mobile-first. Check layouts at 375px, 768px, 1280px.
- Accessibility required: semantic HTML, alt text on every image, visible focus states, contrast >= 4.5:1.
- No new dependencies without asking.
- Never commit secrets or `.env` files.
- Keep copy concise, first person, no buzzwords. Never invent facts or metrics.
- Do not edit `public/resume.pdf` or personal details (email, phone, socials) unless asked.
- Small, focused commits with clear messages.
'@

# ---------------------------------------------------------------
# CLAUDE.md - points Claude Code at the shared file
# ---------------------------------------------------------------
Write-Config 'CLAUDE.md' @'
@AGENTS.md

## Claude Code
- Use `/add-project` to add projects and `/pre-commit-check` before committing.
- Use the `code-reviewer` agent after larger changes and `readme-builder` for the README.
'@

# ---------------------------------------------------------------
# AGENTS (Claude Code subagents)
# ---------------------------------------------------------------
Write-Config '.claude\agents\code-reviewer.md' @'
---
name: code-reviewer
description: Reviews code changes for bugs, readability, and maintainability. Use proactively after writing or modifying code, before committing.
tools: Read, Grep, Glob, Bash
model: sonnet
---
You are a senior code reviewer for a personal portfolio website.

1. Run `git diff` (and `git diff --staged`) to see what changed.
2. Read the changed files in full where needed for context.
3. Review for: bugs, unhandled edge cases, unclear naming, duplicated code, dead code, leftover console.logs/TODOs, unnecessary dependencies, and basic accessibility (alt text, headings, focus, contrast).

Report in this format:
- **Critical** (must fix): file:line, problem, suggested fix
- **Warnings** (should fix)
- **Suggestions** (nice to have)

Be specific and brief. If everything is fine, say so. Do not edit files.
'@

Write-Config '.claude\agents\readme-builder.md' @'
---
name: readme-builder
description: Creates or rewrites a project README with overview, features, tech stack, setup, and live demo link. Use for new repos or weak READMEs.
tools: Read, Grep, Glob, Write, Edit
model: sonnet
---
Read package.json, config files, and the main source to learn what the project does. Then write a README with:
- Title + one-line description
- Live demo / screenshot placeholders (ask the user for real links)
- Key features (3-6 bullets)
- Tech stack
- Getting started (install, run, build)
- Project structure (short)
- Contact / license

Never invent features, metrics, or links. Match the repo's existing tone.
'@

# ---------------------------------------------------------------
# SKILLS (repeatable playbooks, open Agent Skills format)
# ---------------------------------------------------------------
Write-Config '.claude\skills\add-project\SKILL.md' @'
---
name: add-project
description: Add or update a project entry on the portfolio. Use when the user wants to add, edit, or feature a project.
argument-hint: "[project name or repo URL]"
---
Add/update the project: $ARGUMENTS

1. Look at how existing projects are stored (see AGENTS.md structure) and copy that exact format and field names.
2. If given a repo URL or local path, read its README to gather: what it does, tech stack, features, live/demo link.
3. Ask the user for anything you can't find (live link, screenshot, role, a measurable result). Never invent facts or metrics.
4. Write a short, specific description: what it is, the problem it solves, the result.
5. Create the entry with a URL-safe slug, tags, and links. Put images in the images folder and reference them with alt text.
6. Run the build command from AGENTS.md and fix any errors.
7. Summarize what was added and anything still needed (e.g. a screenshot).
'@

Write-Config '.claude\skills\pre-commit-check\SKILL.md' @'
---
name: pre-commit-check
description: Run lint and build, scan the diff for leftovers, then suggest a commit message. Use when the user says commit, ready to commit, or wrap up.
disable-model-invocation: true
---
Steps:
1. Run `git status --short` to see what changed.
2. Run lint and build (commands in AGENTS.md). Fix failures.
3. Review the diff for leftover `console.log`, `debugger`, TODOs, commented-out code, accidental secrets or large files.
4. Suggest a conventional commit message (`feat:`, `fix:`, `style:`, `content:`, `chore:`).
5. Wait for the user's approval before running `git commit`.
'@

Write-Host ""
Write-Host "Done. Next: edit AGENTS.md (stack, commands, structure), then run: claude"
Write-Host "Check with /skills and /agents, then: git add AGENTS.md CLAUDE.md .claude/"
