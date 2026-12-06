# Editing My IT Story

Your paper lives in **index.md**. Open it on GitHub, select the pencil icon, edit, and commit to main. GitHub Pages rebuilds after a commit. Watch the Actions tab for completion.

## Start here
1. Replace the italic writing prompts with your own paragraphs.
2. Edit title, subtitle, and status at the top of index.md. Keep the surrounding --- lines.
3. Change author and description in _config.yml. Keep baseurl as "/mystory".
4. Once the paper is ready, remove the draft note and change status to "Essay" or a revision date.

## Markdown essentials
- Blank lines separate paragraphs.
- **bold** and *italic* add emphasis.
- Use [descriptive link text](https://example.com) for links.
- Use ## for sections and ### for subsections.
- Upload pictures to assets/images/ and embed with:
  ![Describe the image]({{ '/assets/images/your-image.jpg' | relative_url }})
- Add sources in the final section and cite them near the relevant claims.

The lines such as {: #beginnings } give sections stable navigation targets. Keep them when renaming headings. If adding or removing sections, update the links in _layouts/story.html.

## Design
assets/css/story.css controls colors, spacing, responsive layout, and print styling. _layouts/story.html controls the page shell. The site uses Jekyll and the supported Minima theme, with a custom story layout and stylesheet. There are no analytics or external font requests.

## GitHub Pages
Publish from main, /(root), with Deploy from a branch in Settings > Pages.
Site: https://slimtalian.github.io/mystory/
Use your browser's Print / Save as PDF for a clean reading copy.

The original README is preserved. All text marked as a writing prompt is scaffolding, not a claim about your experience.

