# HuskerAI Website

Student organization at the University of Nebraska–Lincoln focused on advancing AI literacy.

## Local Development

```bash
# Install dependencies (one time)
gem install jekyll bundler
bundle install

# Serve locally
jekyll serve
# Site available at http://localhost:4000
```

## Adding Events

Create a new markdown file in `_events/` with the naming pattern:

```
_events/YYYY-MM-DD-event-slug.md
```

Front matter:

```yaml
---
title: "Event Title"
date: YYYY-MM-DD
location: "Room/Building"
description: "Short description for the listing page."
flyer: "/assets/flyers/YYYY-MM-DD-event-slug.png"   # optional
flyer_alt: "Event Title flyer"                      # optional
---

Full event content in markdown here...
```

If an event has a flyer, drop it in `assets/flyers/` (named `YYYY-MM-DD-event-slug.ext` to match the event) and set `flyer` in the front matter. It's shown at the bottom of the event's page, and the events listing shows a small "Flyer" tag (no image is loaded on the listing).

Events with **future dates** appear under "Upcoming Events" and those with **past dates** appear under "Past Events" — automatically.

## Deployment

This site is designed for GitHub Pages. Push to `main` branch and GitHub will build and deploy automatically via Jekyll.

To update the upcoming/past split without new content, set up a weekly GitHub Actions workflow to trigger a rebuild.

## Structure

```
_config.yml        – Jekyll config
_layouts/          – Page templates
_includes/         – Reusable partials (header, footer, logo SVG)
_events/           – Event markdown files (collection)
assets/css/        – Stylesheets
assets/js/         – JavaScript (animated nodes)
assets/img/        – Images
assets/flyers/     – Event flyers (referenced via `flyer` front matter)
index.markdown     – Home page
about.markdown     – About page
officers.markdown  – Officers page
events.markdown    – Events listing (upcoming + past split)
```
