# Prep Work

A boutique consultancy website built with Tailwind CSS.

## About

Prep Work is an Austin, TX-based consultancy specializing in:
- Fractional Leadership
- Custom App Development
- Workflow Automation
- Technical Documentation

## Tech Stack

- **HTML + Jekyll** - One page, filled in from the content files below when GitHub Pages builds the site
- **Tailwind CSS v4** - Styling
- **Sveltia CMS** - Editor at `/admin/` for copy, images and case studies
- **GitHub Pages** - Hosting (deploy from the `main` branch; Pages runs Jekyll on every push)

## Editing content

Everything on the home page lives in plain files:

| What | Where |
| --- | --- |
| Case studies (cards and side panels) | `_case_studies/*.md`, one file each |
| Section headings, intro copy, button and link text, form labels | `_data/home.yml` |
| Services | `_data/services.yml` |
| Client logos | `_data/clients.yml` |
| Platforms | `_data/platforms.yml` |
| Platform tags (filter buttons, labels, colors) | `_data/platform_tags.yml` |
| Testimonials | `_data/testimonials.yml` |
| Business name, logo, tab icon, footer, location, page title, link preview, social links, contact form | `_data/settings.yml` |
| Images | `assets/` |

### Using the CMS

1. Create a fine-grained GitHub personal access token at https://github.com/settings/personal-access-tokens/new with access to only `jasonschulke/prepwork` and the **Contents: Read and write** permission.
2. Open https://prepwork.co/admin/ and choose **Sign In with Token**, then paste the token.
3. Edit and save. Each save is a commit to `main`, and GitHub Pages republishes the site a minute or two later.

You can also edit a local clone without a token: open `/admin/` from a local preview in Chrome or Edge and choose **Work with Local Repository**.

Case studies are sorted on the site by their **Order** number. In the CMS list you can also sort by **Published** date, title, category, or when each one was last changed (read from GitHub), filter to shown, hidden or featured ones, and group by year or category. **Published** fills in today's date for new case studies and isn't shown on the site. The first one marked **Featured** gets the large card. Untick **Show on site** to hide one without deleting it.

Platform tags are edited under **Home page > Platform tags**. Each tag has a label, a key that platforms point to (leave it alone once it's in use) and a color. The colors in the CMS list are all prebuilt into `dist/output.css` (see the `@source inline` line in `src/input.css`), so any of them works without a rebuild.

The invoice generator's tab title, heading and address are edited under **Pages > Invoice generator**. The tool itself is code in `_layouts/invoice-generator.html`.

### Renaming a page address

Change **Page address** and add the old one under **Old addresses**. The `jekyll-redirect-from` plugin (supported by GitHub Pages) then builds a small page at the old address that forwards to the new one. The home page always lives at `/`.

## Development

### Prerequisites

- Node.js 18+
- npm

### Setup

```bash
npm install
```

### Build CSS

```bash
npm run build
```

### Watch for changes

```bash
npm run watch
```

### Local preview

The page is now built by Jekyll, so a plain file server shows the template instead of the content. With Ruby installed:

```bash
gem install jekyll -v 3.10.0
gem install kramdown-parser-gfm webrick jekyll-redirect-from
jekyll serve
```

Then open http://localhost:4000

## Deployment

The site automatically deploys to GitHub Pages when changes are pushed to the `main` branch.

## Project Structure

```
├── index.html          # Page template (Jekyll + Liquid)
├── _config.yml         # Jekyll settings
├── _layouts/           # The invoice generator tool
├── _case_studies/      # One Markdown file per case study
├── _data/              # Home page copy, services, logos, platforms, testimonials
├── _includes/          # Icon snippets
├── admin/              # Sveltia CMS (index.html + config.yml)
├── src/
│   └── input.css       # Tailwind source styles
├── dist/
│   └── output.css      # Compiled CSS
├── assets/             # Images and logos
└── package.json        # Dependencies
```

## License

All rights reserved.
