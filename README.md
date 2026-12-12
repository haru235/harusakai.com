# harusakai.com

Source for [harusakai.com](https://www.harusakai.com), the personal site of Haru Sakai, a full stack .NET developer.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Hosted on Vercel.

## Layout

```
src/
  content.ts              All site text: profile, experience, projects, skills, education
  app/
    page.tsx              The single page (hero, experience, work, about, contact)
    layout.tsx            Fonts, metadata, Vercel Analytics and Speed Insights
    globals.css           Theme colors (dark, blue accent) and base styles
    icon.png              Favicon (the cat)
    api/send/route.ts     Contact form endpoint (sends mail through Resend)
  components/
    Section.tsx           Section wrapper with its heading, plus Tags
    Work.tsx              Project list with the screenshot preview
    ContactForm.tsx       Contact form (client component)
    HeaderCat.tsx         Logo cat; reacts randomly when clicked
    ScrollCat.tsx         Kitten that walks the header as you scroll (runs, sits, sleeps)
    Kitten.tsx            The kitten's poses (pictures in public/images/kitten/)
public/
  Haru-Sakai-Resume.pdf   Résumé (also served at /resume and the old /resume.pdf)
  images/cat.png          The logo cat
  images/kitten/          Walking kitten poses: silhouettes from Logos by Nick's free
                          "26 Vector Cat Silhouettes" (public domain sources, no
                          attribution required), tinted gray
  images/projects/        Project screenshots
```

To change what the site says, edit `src/content.ts`. To add a project, add an entry to `projects` there and put its screenshot in `public/images/projects/`.

## Update the résumé

Replace `public/Haru-Sakai-Resume.pdf` with the new PDF, keeping the file name, and push. The quickest way without a local checkout is on GitHub: open `public/`, choose **Add file → Upload files**, drop in the new PDF with the same name, and commit. Vercel redeploys in about a minute.

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint
```

## Contact form

The form posts to `/api/send`, which validates the input and emails it to you with [Resend](https://resend.com). Replies go straight to the sender (`replyTo` is set to their address). A hidden honeypot field drops most bots.

It needs three environment variables. Copy `.env.example` to `.env.local` for local testing, and add them in Vercel under Project → Settings → Environment Variables:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from the Resend dashboard |
| `FROM_EMAIL` | Sender on a domain verified in Resend |
| `MY_EMAIL` | Address that receives the messages |

Without them the rest of the site works, and the form shows a short "not set up yet" message.

## Deploy

Pushes to `main` deploy automatically once the repo is imported into Vercel (framework preset: Next.js, no build settings to change).
