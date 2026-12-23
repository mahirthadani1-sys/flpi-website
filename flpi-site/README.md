# FLPI website

Plain HTML, CSS and a little JavaScript. There is nothing to install or build, no account is needed to run it, and it works on any web host.

## See it on your own computer

Unzip the folder and double-click `index.html`. It opens in your browser. (The headline fonts need an internet connection. Without one, the site shows with a standard font.)

## Put it online

Any host that serves static files will do. Options that need no coding:

- **Vercel**: see "Updating the site on Vercel" below.
- **Netlify Drop**: go to app.netlify.com/drop and drag the whole folder onto the page.
- **Cloudflare Pages**: create a project, choose "Direct Upload" and upload the folder.
- **GitHub Pages**: put the files in a public repository and switch on Pages in the repository settings.

All of them can use your own domain name later. Buy the domain in a parent's name.

## Updating the site on Vercel

1. **Best for long-term use (same web address every time): GitHub.** Put this folder in a GitHub repository. In Vercel choose Add New, then Project, import the repository, set Framework Preset to "Other", leave the build command and output directory empty, and deploy. After that, every change you commit to the repository is published automatically in about a minute.
2. **No GitHub: Vercel Drop.** Go to vercel.com/drop, sign in, and drop the folder or the zip. To update later, drop the new folder onto the existing project in your Vercel dashboard. Check that the address did not change; if Vercel made a new project instead, use option 1 or 3.
3. **Command line:** install Node, run `npm i -g vercel`, then run `vercel --prod` inside this folder.

Fonts load from Google Fonts, so nothing extra is needed on Vercel.

## Things to change before it goes public

| What | Where |
| --- | --- |
| Contact email | `assets/site.js`, the `CONTACT_EMAIL` line near the top. It updates everywhere. |
| Advisers | `about.html`, the Advisers section. Add names only with each person's written agreement. |
| Dates for the school cycles | `schools.html`, the Dates section. |
| Newsletter | `newsletter.html`. When the first issue is ready, replace the "Under development" label. |

## Rules for keeping the site honest

- Don't call FLPI an NGO, registered, recognised, approved, or connected to the UN or any government body unless that is literally true.
- Don't add testimonials, school counts or endorsements until they are real and the people agree.
- Don't publish anything about a case that is still before a court.
- Keep the "not legal advice" line in the footer.

## How the forms work

The form on the Start a chapter page opens the visitor's own email app with their answers filled in. The website stores nothing.

## Files

- `index.html`, `newsletter.html`, `schools.html`, `about.html`, `start-a-chapter.html`, `policies.html`
- `assets/style.css`: colours and fonts are listed as variables at the top.
- `assets/site.js`: the contact email, the phone menu and the form.
