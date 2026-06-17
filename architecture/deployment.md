# Deployment

```mermaid
flowchart LR
    Local[Local Development] --> Commit[Git Commit]
    Commit --> Push[Push to GitHub]
    Push --> Import[Vercel Import]
    Import --> Deploy[Production Deployment]
    Deploy --> Live[Live Demo URL]
```

**Live Demo:** [https://agency-website-tan-omega.vercel.app/](https://agency-website-tan-omega.vercel.app/)

## Deployment Steps

1. Build locally with `pnpm build` (or `npm run build`).
2. Push to GitHub repository `Valakasneckle/03-agency-website`.
3. Import the repository into Vercel.
4. Deploy with default Next.js settings (no custom build command required).
5. Copy the live production URL.
6. Add the live URL to `README.md` and `.env.example`.
7. Add the live URL to the GitHub repository About section.
8. Add the live URL to your portfolio hub and LinkedIn post.

## Environment Variables

```env
NEXT_PUBLIC_SITE_URL=https://agency-website-tan-omega.vercel.app/
```

No additional environment variables are required for the base site. To enable contact form email delivery in production, add a service API key (e.g., Resend) and wire the form to a server action.
