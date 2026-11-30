# Relay.build — portfolio page

**Live:** https://thienlao1337.github.io/portfoliosite/

A single-page portfolio built with plain HTML, CSS and JavaScript: no framework, no build step, one file.

| Light | Dark |
|---|---|
| ![Portfolio page, light theme](docs/screenshot-light.png) | ![Portfolio page, dark theme](docs/screenshot-dark.png) |

## Features

- Responsive layout (desktop and mobile), no horizontal scroll down to 360 px
- Light and dark theme: follows the system setting, with a manual toggle; every colour is a CSS custom property
- English / Ukrainian switch: picks the visitor's browser language and remembers the choice
- Accessible: keyboard focus styles, `aria` attributes, respects `prefers-reduced-motion`
- Project illustrations are inline SVG drawn from the same colour tokens, so they follow the theme too

## Projects featured on the page

| Project | Stack |
|---|---|
| [Crypto Hub](https://github.com/thienlao1337/crypto-hub) — multi-exchange crypto portfolio, signals, alerts and auto-trading | Python, FastAPI, PostgreSQL, ccxt, Docker |
| [MatchFlow AI](https://github.com/thienlao1337/matchflow-ai) — job-posting analysis with a deterministic match score, web + mobile | TypeScript, Next.js, Expo, Vercel AI SDK |
| [Relay assistant bot](https://github.com/thienlao1337/relaybot_) — Telegram bot with a Mini App, RAG assistant and payments | Python, aiogram 3, SQLAlchemy |
| [Chess rules engine](https://github.com/thienlao1337/chess) — complete chess rules, verified with perft | C#, .NET 8, xUnit |

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server
```
