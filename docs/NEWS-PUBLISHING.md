# Publishing news with Pages CMS

## Connect the editor once

1. Commit and push this integration to the repository's `main` branch before connecting Pages CMS. The local configuration is not available to the hosted editor until it is pushed.
2. Open [Pages CMS](https://app.pagescms.org/) and sign in with GitHub using the customer-owned account that will manage the website.
3. Authorize/install the Pages CMS GitHub app for the intended repository. The current repository is `h1smak/safe_pathways`; use the customer's repository instead if ownership has been transferred. Grant access only to the intended repository. Saving content requires repository write access.
4. Open that repository and select `main`. Pages CMS reads `.pages.yml` and displays **News, events and publications**, **News images**, and **News downloads**.
5. In GitHub repository Settings > Pages, confirm the source is **GitHub Actions**. The existing `Deploy to GitHub Pages` workflow publishes pushes to `main` or `master`.
6. Confirm the customer has the repository access needed by the hosted free plan. Use a customer-owned GitHub account with write access; do not make paid collaborator roles or cloud storage a requirement.
7. Practise saving a draft, publishing a temporary article, confirming the deployment succeeds, and unpublishing it before final handover.

No CMS API key, application server, database, or new paid subscription is required by this integration. Hosting and GitHub usage remain subject to the accounts' limits. Domain renewal is separate. Account authorization and hosted CMS access must be completed by the account owner; repository configuration alone does not connect the account.

## Add an article

1. Open **News, events and publications** and create an entry.
2. Enter a unique **URL ID**, such as `riga-workshop-december-2026`. Use lowercase letters, numbers, and hyphens. Keep the ID unchanged after publishing so existing article links continue working.
3. Choose the article date, category, and optional city. Leave the city empty or select **Project-wide** for general project updates.
4. Enter the English title and summary. Build the English article body by adding paragraphs, section headings, images, or downloads. Reorder blocks as needed. Plain text is displayed as entered; Markdown and HTML formatting are not interpreted.
5. Optionally add a cover image, caption/photo credit, and downloadable attachments. Every image needs meaningful alternative text. Each download needs a title and an uploaded file.
6. Leave **Publish on the website** off and save to keep a draft. When ready, switch it on and save again.
7. Wait for the GitHub Actions deployment to finish, then check the News page and article on the live site. A successful CMS save means the content was committed; the live site updates only after deployment succeeds.

Published articles appear newest first on the News page and in the latest-news section. Article dates control ordering; future dates do not schedule publication. Use the publish switch to control visibility. Saving edits to an already published entry publishes those edits after the next successful deployment; there is no separate approval stage or configured live preview.

Drafts are excluded from the visible article list and article routes. They are still stored in Git and may be included in build assets, so drafts must not contain confidential information.

## Images and downloads

Use the upload controls in the relevant fields. Images are stored under `public/news/images/` and downloads under `public/news/files/`. The CMS writes `/news/images/...` and `/news/files/...` paths; the website automatically adds its deployment prefix, currently `/safe_pathways/`.

Supported image uploads: JPG/JPEG, PNG, and WebP. Aim for 1600px width and compress large photographs before uploading. Download uploads support PDF, Word, Excel, PowerPoint, and ZIP files. Optional format and size fields are display labels; enter accurate values.

Use a unique filename for new media. Do not remove or replace a file that another published article uses. A missing referenced local file stops the build and leaves the previous successful version online.

## Translations

Expand **Optional translations** and choose Latvian, Dutch, Spanish, or Traditional Chinese. Translate the title, summary, and body as available. An empty field uses the corresponding English field. An empty translated body uses the entire English body; a nonempty translated body replaces it in full, so include all the desired blocks in that translation. Cover-image captions and sidebar attachments are shared across languages; captions and downloads inside translated body blocks can be translated separately.

All six existing articles and their five language versions are migrated. Article text is no longer edited in the interface translation catalogs.

## Correct or withdraw an article

Edit the entry and save to correct it. To withdraw it without deleting the content, turn **Publish on the website** off and save. Its previous URL will show the article-not-found page after deployment. Republishing the same ID restores that URL.

Changes and uploaded files are saved in GitHub history. A repository maintainer can recover older versions using GitHub commits. Keep customer access to GitHub and domain/hosting accounts documented, including account recovery and a named contact for future technical maintenance.

## If publishing fails

Open the repository's **Actions** tab and the latest deployment. The build checks published articles for unique valid IDs, real calendar dates, required English copy, supported body blocks, image alternative text, and existing local media. Correct the reported entry or set it back to draft and save. The previous successful deployment stays live until a new deployment succeeds.

For developer verification, run `npm run check:news`, `npm run check:locales`, and `npm run build`. The production build runs the news checks automatically. No GitHub token is embedded in the public website.
