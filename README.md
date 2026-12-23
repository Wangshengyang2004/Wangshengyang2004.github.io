# Shengyang Wang — Robotics portfolio

Jekyll site for [wangshengyang2004.github.io](https://wangshengyang2004.github.io/), originally based on the [Northwestern MSR student template](https://github.com/NU-MSR/msr-student-template).

## Local development

Use Jekyll 3.10 with `kramdown-parser-gfm`. Run `jekyll build --safe` for a static build or `jekyll serve` for development. The generated site lives in `_site/`.

## Adding work

Create one Markdown file per project in `_projects/`. Keep the permalink stable when changing its title or display order.

- Set `layout: project`, `order`, `title`, `date`, `permalink`, `summary`, `topics`, `image` and `alt`. Images live in `public/images/`.
- For a silent looping demo, add `video: filename.mp4` and put the 16:9 clip in `public/videos/`. The card and detail page use `image` as its poster. Set `preview_video` for a shorter homepage clip and add `chapters` as a list of `[start_seconds, label]` pairs for the detail video.
- Set `show_month: true` to show the month and year for a project with a known release month. Papers with an arXiv identifier show the month automatically.
- Set `status: Ongoing` to display the project status in place of the date on the homepage and detail page.
- Use `tracks: [Research]`, `[Engineering]` or `[Research, Engineering]`. The same document supplies the homepage card and detail page.
- Set `code` for a public repository. For a paper, supply `paper` (full title), `authors`, `arxiv` (quoted identifier without version) and `version` (number). Use the first public release (arXiv v1) for `date` even after revisions or journal acceptance. For a journal article, set `doi`, `venue`, `short_venue` and `journal_year` separately. The publication list uses the DOI as its primary link when available.

News and background are in `index.html`. Contact links live in `_config.yml`.
