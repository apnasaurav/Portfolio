# Portfolio

Personal site of Saurav Kumar. Vite renders the React components to static HTML.
The browser only needs JavaScript for theme selection, email copying and one-time
scroll reveals. The content and links work without it. Motion respects the system
reduced-motion preference.

Vite includes the CSS in the HTML so the first screen needs no extra stylesheet
request. When the browser reports Data Saver, a 3G or slower connection, or at
most 2 GB of device memory, the page uses system fonts and a single, immediately
visible intro animation. The print layout is unchanged.

Above 80rem, the layout, type and spacing grow together. Project previews
reserve their 16:9 space and use native lazy loading so the browser can fetch
images before they scroll into view.

```sh
npm ci
npm run dev      # local preview
npm run build    # production files in dist/
```

## Update the content

All text, links, projects and jobs are in `src/data/portfolio.ts`.

Images are in `public/images/`:

- `profile/`: your photo
- `projects/`: screenshots, one folder per project
- `logos/tech/`: technology logos
- `logos/companies/`: employer, client and LinkedIn logos

When updating a photo or screenshot, export its smaller WebP versions from the
same original. For example, `webp('profile/saurav-kumar', 800, 800, [224, 352])`
uses `saurav-kumar.webp`, `saurav-kumar-224.webp` and `saurav-kumar-352.webp`.
Keep the widths in sync so the browser downloads only the size it needs.

Logos come from [Devicon](https://devicon.dev) (MIT) and [Simple Icons](https://simpleicons.org) (CC0). The LTM and Microsoft logos come from their official sites. All are trademarks of their owners.

### Refresh the resume

The [downloadable resume](./public/Saurav-Kumar-Resume.pdf) is a separate
one-page A4 PDF. Unlike the site's print view, it lists the internship and
trainee roles separately and focuses on cloud reliability projects. Use only
public details, check the dates and links, and replace the PDF at the same
path to preserve both download URLs. To hide the download, clear
`profile.resume` and remove the PDF from `public/`.

## Publish

Pushes to `main` run the [Pages workflow](.github/workflows/deploy.yml) with Node 24.
Only `dist/` is published to [thesaurav.space](https://thesaurav.space/).
The build also serves the public resume at the previous `assets/resume.pdf` URL.

Namecheap BasicDNS points the apex domain to GitHub Pages and `www` to
`apnasaurav.github.io`. The custom domain is set in the repository's
**Settings > Pages**. The Actions deployment does not use a `CNAME` file.

## License

[MIT](LICENSE)
