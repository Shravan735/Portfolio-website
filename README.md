# Shravan Gowda — Portfolio

A static, interactive portfolio presenting the real-world problems behind Shravan’s projects, experience, and skills. The About section contains direct email and phone links, LinkedIn and GitHub profiles, and a downloadable résumé.

## Run locally

Requires Node.js 22 or newer.

```sh
npm install
npm start
```

Open `http://localhost:3000`. To choose another port, set `PORT` before running `npm start`.

## Deploy to Vercel

The repository includes `vercel.json`. Vercel builds the site with `npm run build` and serves the generated `public` directory. Connect the repository to Vercel and deploy; no database, mail server, environment secrets, or contact-form service is required.

The static deployment publishes only the `public` output directory. It includes security response headers and a restrictive Content Security Policy. The local preview server also limits requests to files inside `public` and rejects non-read methods.

## Update portfolio content

Edit `content.json` for the profile, projects, repository links, experience, education, skills, achievements, certifications, and languages. `npm run build` checks the JavaScript syntax and copies content into the public output. Replace `public/static/resume.pdf` to update the résumé download.

## Check the site

```sh
npm test
```

Tests verify the generated portfolio, links, résumé file, local preview path handling, and Vercel security configuration.
