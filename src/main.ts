const root = document.documentElement
const themeButton = document.querySelector<HTMLButtonElement>('#theme')!
themeButton.disabled = false
themeButton.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'))
themeButton.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark'
  root.dataset.theme = dark ? 'dark' : 'light'
  themeButton.setAttribute('aria-pressed', String(dark))
  try {
    localStorage.setItem('theme', root.dataset.theme)
  } catch (error) {
    console.warn('Theme changed for this visit only. Browser storage is unavailable.', error)
  }
})

const copyButton = document.querySelector<HTMLButtonElement>('#copy')!
const copyLabel = copyButton.querySelector('span')!
const email = document.querySelector<HTMLAnchorElement>('#email')!
let resetLabel: number

copyButton.disabled = false
copyButton.addEventListener('click', async () => {
  window.clearTimeout(resetLabel)
  try {
    await navigator.clipboard.writeText(email.textContent)
    copyLabel.textContent = 'Copied'
  } catch {
    window.getSelection()?.selectAllChildren(email)
    copyLabel.textContent = 'Copy manually'
  }
  resetLabel = window.setTimeout(() => { copyLabel.textContent = 'Copy' }, 2500)
})

if (
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
  'IntersectionObserver' in window
) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer.unobserve(entry.target)
      // Don't fade out content that's already visible on load or after an anchor jump.
      if (entry.boundingClientRect.top >= innerHeight - 64) entry.target.classList.add('enter')
    }
  }, { rootMargin: '0px 0px 32px' })

  document.querySelectorAll('[data-reveal]').forEach((element) => reveal.observe(element))
}
