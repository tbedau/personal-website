---
title: "Projects"
layout: "projects"
metaTitle: "Projects"
# Each project: name, slug (its anchor and the prefix of its images), tagline,
# body (Markdown), year, type, stack, links, and shots. A shot's src is a file in
# assets/images/projects/, 16:10; dark is the same view in the project's dark
# theme, shown when this site is dark.
projects:
  - name: "oncolabels"
    slug: "oncolabels"
    tagline: "Every EU-approved indication for targeted, immune and hormone cancer therapies, with the biomarker and cut-off it requires."
    body: |
      Which drugs are approved for EGFR-mutant lung cancer in the first line? What is the PD-L1 cut-off for pembrolizumab in gastric cancer? The answers sit in section 4.1 of some two hundred EMA product information documents that change every few weeks. oncolabels reads them so you can search by tumour, line of therapy, biomarker or drug, and every entry links back to its sentence in the label.

      Two AI models from different vendors read each label independently, a third checks every row, and Claude Opus decides where they disagree. Every reading and decision is published with the data. A daily job checks EMA for changes. The same data is available as a CSV download, a JSON API, a command line tool and an MCP server.
    year: "2026"
    type: "Web app"
    stack: "TypeScript, React, Cloudflare Workers"
    links:
      - label: "oncolabels.com"
        url: "https://oncolabels.com/"
    shots:
      - src: "oncolabels-query.png"
        dark: "oncolabels-query-dark.png"
        caption: "A search for “HER2 gastric”, read as a biomarker and a tumour"
      - src: "oncolabels-tumour.png"
        dark: "oncolabels-tumour-dark.png"
        caption: "A tumour page, with the tests that decide treatment"
      - src: "oncolabels-updates.png"
        dark: "oncolabels-updates-dark.png"
        caption: "New drugs and label changes, from EMA's record"
      - src: "oncolabels-home.png"
        dark: "oncolabels-home-dark.png"
        caption: "The start page"

  - name: "Blue Book Search"
    slug: "blue-book-search"
    tagline: "A fast search for the WHO Classification of Tumours. Used daily by pathologists worldwide."
    body: |
      The WHO Blue Books are the reference pathologists diagnose by, and finding a chapter on the official site takes longer than it should. Blue Book Search covers 2,700 tumour chapters in 19 books. Type a tumour name, an abbreviation, a former name or an ICD-O code, and one click opens the matching chapter at WHO. Typos are forgiven, and tumor finds tumour.

      It is free and non-commercial. In late 2026 I rebuilt it from the ground up, with a new design and a search index that ships inside the app instead of a separate search server.
    year: "2025"
    type: "Web app"
    stack: "TypeScript, React, Cloudflare Workers, Supabase"
    links:
      - label: "bluebooksearch.com"
        url: "https://bluebooksearch.com/"
    shots:
      - src: "blue-book-search-home.png"
        dark: "blue-book-search-home-dark.png"
        caption: "Results appear with every keystroke, grouped by book"
      - src: "blue-book-search-books.png"
        dark: "blue-book-search-books-dark.png"
        caption: "The 19 books it searches"

  - name: "WHO Blue Books Skills"
    slug: "who-blue-books-skills"
    tagline: "An Agent Skill that turns the WHO Classification of Tumours into active learning for pathologists."
    body: |
      A skill for Claude Code with three ways of working: look up diagnostic criteria and differentials, generate a study plan for a whole Blue Book, or get a teaching review of any topic. I wrote about the idea in [How to Use Agent Skills for Domain-Specific Learning](/blog/agent-skills-learning/).
    year: "2026"
    type: "Agent Skill"
    stack: "Python, Markdown"
    links:
      - label: "github.com/tbedau/who-blue-books-skills"
        url: "https://github.com/tbedau/who-blue-books-skills"
    shots:
      - src: "who-blue-books-skills-terminal.png"
        caption: "The skill introducing itself in Claude Code"

  - name: "claude-runner"
    slug: "claude-runner"
    tagline: "Runs headless Claude Code jobs on a Mac, on a schedule or from a webhook."
    body: |
      A bash script, a few YAML files and macOS launchd, with retries, logs and push notifications. An optional dashboard shows job status and live logs, and starts jobs by hand. It runs my nightly paper digests, literature alerts and an overnight to-do list. The full story is in [the blog post](/blog/claude-runner/).
    year: "2026"
    type: "Open source"
    stack: "Bash, TypeScript, Bun, React"
    links:
      - label: "github.com/tbedau/claude-runner"
        url: "https://github.com/tbedau/claude-runner"
    shots:
      - src: "claude-runner-dashboard.png"
        caption: "The dashboard, with recent runs"
      - src: "claude-runner-jobs.png"
        caption: "Jobs and their schedules"
      - src: "claude-runner-editor.png"
        caption: "A job as a form and as YAML"

  - name: "Photolog"
    slug: "photolog"
    tagline: "A small site where I (try to) post one photo a day."
    body: |
      Each hand-picked photo gets the whole screen to itself, in a feed you scroll through by day and an archive that shows them all by month. Photos are resized and encoded in the browser before upload, so the whole site runs on a single Cloudflare Worker.
    year: "2024"
    type: "Web app"
    stack: "TypeScript, Hono, Cloudflare Workers"
    links:
      - label: "photolog.tillmannbedau.com"
        url: "https://photolog.tillmannbedau.com/"
    shots:
      - src: "photolog-day.png"
        caption: "One day, one photo"
      - src: "photolog-archive.png"
        caption: "The archive, by month"

  - name: "ReproAudit"
    slug: "reproaudit"
    tagline: "Automated reproducibility audits for research code."
    body: |
      Give it a repository and it combines static analysis with AI reviewers that explore the code the way an engineer would, then reports what stands between the code and someone else running it. In early access.
    year: "2026"
    type: "Web app"
    stack: "Python, React, Claude Agent SDK"
    links:
      - label: "reproaudit.com"
        url: "https://reproaudit.com/"
    shots:
      - src: "reproaudit-home.png"
        caption: "The start page"
      - src: "reproaudit-review.png"
        caption: "What an audit covers"
---

Software I build and run alongside residency. Most of it started with something in my own work that was slower or more error-prone than it needed to be.
