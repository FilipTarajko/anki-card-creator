# Tool for creating complex Anki notes quickly

Allows for faster note creation by allowing to:

- create note presets
- automatically fill fields with predefined default values
- select fields' values from predefined values
- hide fields which don't need to be visible
- quickly import data to Anki

## Live site

https://ankicc.vercel.app/

Frontend: Vercel (from GitHub)  
Backend: Fly.io (from docker image)  
MongoDB: MongoDB Atlas

## Used technologies

[<img align="left" width="26" height="26" alt="Svelte" src="readmeIcons\devicons_svelte.svg" style="padding: 0 20px 16px 0"/>](https://svelte.dev "Svelte")
[<img align="left" width="26" height="26" alt="Skeleton" src="readmeIcons\Skeleton.png" style="padding: 0 20px 16px 0"/>](https://www.skeleton.dev "Skeleton")
[<img align="left" width="26" height="26" alt="Typescript" src="readmeIcons\devicons_typescript.svg" style="padding: 0 20px 16px 0"/>](https://www.typescriptlang.org "Typescript")
[<img align="left" width="26" height="26" alt="Javascript" src="readmeIcons\devicons_javascript.svg" style="padding: 0 20px 16px 0"/>](https://en.wikipedia.org/wiki/JavaScript "Javascript")
[<img align="left" width="26" height="26" alt="TailwindCSS" src="readmeIcons\devicons_tailwindcss.svg" style="padding: 0 20px 16px 0"/>](https://tailwindcss.com "TailwindCSS")
[<img align="left" width="26" height="26" alt="Rust" src="readmeIcons\vscode-icons_file-type-rust.svg" style="padding: 0 20px 16px 0"/>](https://www.rust-lang.org "Rust")
[<img align="left" width="26" height="26" alt="Axum" src="readmeIcons\Axum.png" style="padding: 0 20px 16px 0"/>](https://github.com/tokio-rs/axum "Axum")
[<img align="left" width="26" height="26" alt="CSS" src="readmeIcons\devicons_css3.svg" style="padding: 0 20px 16px 0"/>](https://en.wikipedia.org/wiki/CSS "CSS")
[<img align="left" width="26" height="26" alt="HTML" src="readmeIcons\devicons_html5.svg" style="padding: 0 20px 16px 0"/>](https://en.wikipedia.org/wiki/HTML "HTML")
[<img align="left" width="26" height="26" alt="MongoDB" src="readmeIcons\devicons_mongodb.svg" style="padding: 0 20px 16px 0"/>](https://mongodb.com "MongoDB")
[<img width="26" height="26" alt="Tauri" src="readmeIcons\devicons_tauri.svg" style="padding: 0 20px 16px 0"/>](https://tauri.app "Tauri")

## Running locally

frontend (needs `PUBLIC_BACKEND_URL` in `frontend/.env`: `https://ankiccbackend.fly.dev`, or `http://localhost:8080` for a local backend):

```bash
cd frontend
npm ci # the first time, and after dependencies change
npm run dev
```

desktop app (Tauri, needs Rust and [Tauri's system dependencies](https://tauri.app/start/prerequisites/)):

```bash
cd frontend && npm run tauri dev
```

backend:

```bash
cd backend && cargo run
```

## Building the desktop app

```bash
cd frontend
npm run tauri build -- --bundles none # only the program, without installers
```

The program is then in `frontend/src-tauri/target/release/`.

## Updating backend

```bash
cd backend && cargo build --release && fly deploy
```
