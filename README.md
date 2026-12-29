# TCRM website

Website for Toronto Church on the Rock Ministries, built with [Next.js](https://nextjs.org).
All pages are built. Some content is still a placeholder.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

    npm install
    npm run dev

Then open http://localhost:3000.

## Where things are

| Folder or file | What it holds |
| --- | --- |
| `content/site.ts` | Times, links, giving details and home page wording |
| `content/pages.ts` | Wording for the other pages, including the events list |
| `content/verses.json` | 366 King James Version verses, one shown each day |
| `app/` | One folder per page |
| `components/` | One file per section of the page |
| `app/globals.css` | Colours, fonts and layout |
| `app/layout.tsx` | Page title and search description |

Items marked `placeholder: true` in the `content` folder still need real content.

## Before launch

- Replace the hero artwork and logo
- Add the email notification to the church address in Netlify, then send a test from each form
- Set `LAUNCHED` to true in `app/layout.tsx` so search engines list the site
- Add the check that shows the YouTube live stream when the channel is live

## Forms

Netlify Forms receives every form. A new form or field must also be added to `public/__forms.html`.

Do not put passwords or keys in this repository. Use a `.env.local` file, which Git ignores.
