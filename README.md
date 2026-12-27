# Durga Sai Mahesh Peyyala — Portfolio

This React/Vite portfolio can be run from the existing repository or deployed as a standalone GitHub repository.

From the existing repository root, run:

```sh
npm run dev -- Portfolio
```

To build it locally from the existing repository root:

```sh
npm run build -- Portfolio
```

If this folder is the root of its own repository, use:

```sh
npm install
npm run dev
npm run build
```

The `vercel.json` config builds the standalone project and publishes `dist`. Import the GitHub repository into Vercel with the project root set to the repository root.

The resume download is served from `public/resume.pdf`. Contact links and the form open Gmail compose with the message prefilled; the site does not send through a backend service.

The profile image is `public/photo_blurred_background.jpg`.
