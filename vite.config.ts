import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig } from 'vite'
import App from './src/App.tsx'
import { profile } from './src/data/portfolio.ts'

export default defineConfig({
  // Relative paths let the build run at a domain root or in a subfolder such as GitHub Pages.
  base: './',
  build: { modulePreload: false },
  plugins: [
    tailwindcss(),
    {
      // Render the React components here so visitors never download or hydrate React.
      name: 'portfolio-html',
      transformIndexHtml(html) {
        const title = `${profile.name} | ${profile.role}`
        const description = `${profile.role} in ${profile.location}. ${profile.tagline}`
        return html
          .replaceAll('%PAGE_TITLE%', () => renderToStaticMarkup(title))
          .replaceAll('%PAGE_DESCRIPTION%', () => renderToStaticMarkup(description))
          .replace('<!--portfolio-->', () => renderToStaticMarkup(createElement(App)))
      },
      generateBundle() {
        // Keep links shared from the previous site pointing to the current public resume.
        if (profile.resume) {
          this.emitFile({
            type: 'asset',
            fileName: 'assets/resume.pdf',
            source: readFileSync(join(import.meta.dirname, 'public', profile.resume)),
          })
        }
      },
    },
  ],
})
