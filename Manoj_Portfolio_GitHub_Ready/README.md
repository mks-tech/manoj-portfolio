# Manoj Kumar Singh | Personal Portfolio

An independent frontend export of the source code supplied from Emergent. The original
React sections, styling, animations, favicon and Manoj Classes screenshot are retained.
The build tooling is Vite instead of CRACO/Create React App. Emergent-only preview
plugins, analytics and external editor scripts are not included. No Python backend,
database, secret keys or paid API service is required.

## Upload to GitHub (no local software installation required)

1. Extract the downloaded source ZIP using Windows **Extract All**.
2. Open the extracted folder containing `package.json`, `src`, and `public`.
3. Go to https://github.com/mks-tech/manoj-portfolio and choose **uploading an existing file**
   on the empty repository, or **Add file > Upload files** if files exist.
4. Drag all files and both folders from that folder into GitHub's upload area.
   Keep the directory structure intact. Do not upload the ZIP itself.
   The root of the repository must contain `package.json` and `index.html`.
5. Click **Commit changes**. Ensure the `public/projects/manoj-classes.webp` image
   and `public/resume.pdf` are visible in GitHub after upload.

## Deploy with Vercel

1. Open https://vercel.com/ and sign in using GitHub.
2. Select the free **Hobby** plan for a personal, non-commercial portfolio.
3. Create a new project and import the `mks-tech/manoj-portfolio` repository.
4. Confirm the settings (also configured in `vercel.json`):

   | Setting | Value |
   | --- | --- |
   | Framework preset | Vite |
   | Root directory | . (repository root) |
   | Install command | npm ci |
   | Build command | npm run build |
   | Output directory | dist |
   | Node.js version | 22.x or compatible newer LTS |
   | Environment variables | None |

5. Select **Deploy** and open the generated Vercel URL. No custom domain purchase
   is required. Free usage limits and platform terms apply.

## Edit later for free

Edit `src/content.js` for professional details, contact details and projects.
The source currently preserves the original blank email/photo and resume placeholder.

- Resume: replace `public/resume.pdf` with your real PDF using the same filename.
  The existing placeholder was recreated from the two lines of text you supplied.
- Photo: upload an image to `public/profile.jpg` and set `photo: "/profile.jpg"`
  in `src/content.js`.
- Email: enter your preferred public email in the `email` field in `src/content.js`.
  If blank, the contact button goes to LinkedIn.
- Project link: the separate Manoj Classes site is still linked at its existing
  Emergent address; its hosting is not changed by this export.

Commit changes to GitHub; Vercel will rebuild the website automatically when connected.

## Optional local preview

Install a supported Node.js LTS release (22.12 or later). In this folder run:

```sh
npm ci
npm run dev
```

For a production build:

```sh
npm run build
npm run preview
```

The production output is written to `dist`. The site uses the original Google Fonts
link with fallback fonts if offline. The website itself is frontend-only.

## Export verification

The locked dependencies were installed with `npm ci` and `npm run build` succeeded.
The production output was served locally and checked in Chromium at desktop and mobile
sizes, including navigation, resume download, project image and contact destination. No
uncaught browser errors were detected during these checks. The external live site links
and Vercel deployment have not been tested against a live account.
