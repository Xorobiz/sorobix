# Sorobix

<p align="center">
  <img src="./src/assets/Sorobix_Logo.svg" alt="Sorobix logo" width="380" height="190">
</p>

> Browser IDE for writing, compiling, deploying, and invoking Soroban smart contracts on Stellar Futurenet.

Sorobix removes local toolchain setup from the contract development loop. Write Rust in the browser, format it, compile it to WASM, deploy it to Futurenet, and invoke functions by contract ID.

## Features

- CodeMirror Rust editor with an editable `Cargo.toml`
- Account generation funded by Futurenet FriendBot
- REST formatting and WebSocket compilation
- Contract deployment and invocation against Futurenet
- Three switchable local accounts for testing
- In-app quickstart and execution output panel

## Architecture

```text
Browser (this app)
  ├── POST /formatter            → REST formatter
  ├── WS   /ws/compile           → WASM handler + Redis cache
  ├── POST /api/account          → Rust API + FriendBot
  ├── POST /api/deploy           → Rust API + Futurenet RPC
  └── POST /api/invoke           → Rust API + Soroban CLI
```

Related repositories:

- Backend API: <https://github.com/Xorobiz/sorobix-api>
- WebSocket handler: <https://github.com/Xorobiz/wasm-handler>
- Deployment: <https://github.com/Xorobiz/sorobix-deployment>

## Prerequisites

- Node.js 20 or newer and npm
- A reachable Sorobix backend (the public default is `https://backend.sorobix.xyz`)
- Optional: a local backend stack from `sorobix-deployment`

## Local setup

```bash
git clone https://github.com/Xorobiz/sorobix.git
cd sorobix
npm ci
cp .env.example .env
npm start
```

The app runs at <http://localhost:3000>.

### Configuration

| Variable | Default | Description |
| --- | --- | --- |
| `REACT_APP_BACKEND_URL` | `https://backend.sorobix.xyz` | REST API base URL |
| `REACT_APP_COMPILE_WS_URL` | `wss://backend.sorobix.xyz/ws/compile` | Compiler WebSocket URL |

Create React App only exposes variables prefixed with `REACT_APP_` to browser code. Restart `npm start` after changing `.env`.

## Quality checks

```bash
npm test -- --ci
npm run build
```

CI runs the same commands on pushes and pull requests.

## Deployment

`npm run build` emits a static site in `build/`. Host it behind an SPA fallback so that browser routing works. Configure the two `REACT_APP_` URLs at build time for a non-production backend.

## Security notes

This is a developer tool aimed at Futurenet. Secret keys are entered in the browser and persisted in `localStorage` for the demo account switcher. Do not use production keys, shared machines, or untrusted browsers with Sorobix.

## License

MIT.
