# News images and downloads

News is edited through Pages CMS using the repository's .pages.yml. See [the publishing and handover guide](../../docs/NEWS-PUBLISHING.md).

Article files live in src/content/articles/*.json. Upload images to public/news/images/ and downloads to public/news/files/ through the editor. Saved media paths omit public/; the website adds the deployment prefix automatically.

The editor supports cover images, captions, alternative text, downloadable attachments, and paragraph, heading, image, and download blocks in the article body. News contains English fields only and displays in English for every website language. Run npm run check:news to validate published articles and their media.
