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
