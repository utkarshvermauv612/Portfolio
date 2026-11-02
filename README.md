# Utkarsh Verma — Portfolio

A personal portfolio showcasing my work as a frontend developer and UI/UX designer. The site includes an interactive home page, skills and services, a project gallery with individual project pages, and a contact form.

## Preview

| Loading Preview | Home | Skills |
| --- | --- | --- |
| ![Portfolio loading preview](./docs/screenshots/loading-preview.png) | ![Portfolio home page](./docs/screenshots/home.png) | ![Portfolio skills section](./docs/screenshots/skills.png) |

![Portfolio services section](./docs/screenshots/services.png)

## Built with

- Next.js 16 and React 19
- TypeScript and Tailwind CSS 4
- Framer Motion, GSAP, and React Three Fiber for animation and 3D visuals
- MongoDB and Resend for optional contact-form persistence and email notifications

## Getting started

Use Node.js and npm, then install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values you want to use:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string for saving contact messages |
| `RESEND_API_KEY` | Resend API key for contact-form email notifications |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, for example `http://localhost:3000` |

MongoDB persistence and Resend email notifications are optional for local development. Configure the relevant credentials to enable those integrations.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Deployment

Deploy the project to a platform that supports Next.js, such as [Vercel](https://vercel.com/). Configure the environment variables for any contact-form integrations in the deployment settings, then build with `npm run build`.
