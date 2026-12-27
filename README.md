# Ivan Kucher: portfolio

**Live:** https://thienlao1337.github.io/portfoliosite/

My projects on one page, in English, German and Ukrainian. Plain HTML, CSS and JavaScript modules:
no framework, no build step, no external requests.

| Light | Dark, German |
|---|---|
| ![Start page with two phones showing TripLedger](docs/light.jpg) | ![The projects in German, dark theme](docs/dark.jpg) |

## Details

- **Three languages.** The page follows the browser's language, `?lang=de` links to one directly, and the choice is
  remembered. English is in the HTML, so the page also works without JavaScript.
- **Light and dark**, by system setting or button, without a flash on load.
- **Projects filtered by technology**, screenshots open in a larger view.
- **Accessible:** checked with axe in both themes at desktop, tablet and phone width; no horizontal scrolling at 360 px.

## Files

| | |
|---|---|
| `index.html` | The page, in English |
| `js/i18n.js` | German and Ukrainian texts, by the same keys as `data-i18n` in the page |
| `js/site.js` | Language, theme, filter, screenshot viewer |
| `css/site.css` | Colours for both themes at the top |
| `fonts/` | Mulish, [OFL](fonts/LICENSE) |

## Run locally

```bash
python -m http.server
```
