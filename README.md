# Jia Arun · Portfolio

Portfolio of Jia Arun, a third-year design student exploring design, technology and human behaviour.

Built with Next.js, Tailwind CSS, GSAP and Three.js. Features a 3D keyboard of skills and hobbies, and an isometric bookshelf of projects.

## Run it locally

```bash
npm install -g pnpm
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

## Contact form

Sign up at [Resend](https://resend.com), then paste your key after `RESEND_API_KEY=` in `.env.local`. Add the same key in Vercel when deploying.

## Edit the content

| What | Where |
| --- | --- |
| Name, email, links, site URL | `src/data/config.ts` |
| Keyboard keys | `src/data/constants.ts` |
| Books and board games | `src/data/hobbies.ts` |
| Projects | `src/data/projects.tsx` |
| Project covers | `public/assets/projects-screenshots/` |

## Credits

This site started from the open-source [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio) template by Naresh Khatri (MIT). The original licence is kept in `LICENSE` as the licence requires.
