# X-Tra Technology website

A one-page company showcase and enquiry site. Built with Next.js, TypeScript and
Tailwind CSS, and exported as plain files that run on any web host. No Node
server is needed on the live site.

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command                | What it does                          |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Preview with live changes             |
| `npm run build`        | Create the finished website in `out/` |
| `npm run preview`      | Serve `out/` at http://localhost:4000 |
| `npm run lint`         | Check the code                        |
| `npm run typecheck`    | Check the types                       |
| `npm run format:check` | Check the formatting                  |

## Change contact details, solutions or brands

Everything is in [`src/data/site.ts`](src/data/site.ts). Edit it, run
`npm run build`, and upload `out/` again. The page, footer, form, search data
and email drafts all read from that file.

The logo is `src/assets/xtra-logo.png`. The product
pictures in `src/assets/renders` were made for this site in Blender. They show
generic equipment, not a particular model.

## Google search

The build creates `robots.txt` and `sitemap.xml`, and the homepage carries its
preferred address and business details for search engines. The other spellings
of the name are `otherNames` in `src/data/site.ts`. The address and phone
number should match the Google Business Profile exactly.

## Animation

All scroll-driven motion is in
[`ScrollScenes.tsx`](src/components/site/ScrollScenes.tsx), using GSAP
ScrollTrigger. It only reads the scroll position and never holds the page.
Visitors who prefer reduced motion, or have no JavaScript, get still pictures
with every step written out. `src/data/scene-paths.ts` holds the cable
positions traced from the pictures, so replace the two together.

## Put it online (GoDaddy cPanel)

1. Set `NEXT_PUBLIC_SITE_URL` to the real address if it is not
   `https://xtratechnology.com` (copy `.env.example` to `.env.local`).
2. Run `npm run build`.
3. In cPanel > File Manager, upload **the contents of `out/`** into
   `public_html`. Upload nothing else from this project.

## Enquiries

**As delivered:** on a computer the form opens a filled-in Gmail message in a
new tab. On a phone it opens the phone's email app. The visitor presses send. "Copy enquiry" covers people without one. Nothing is
sent by the website itself.

**Optional: send from the website.** `server/cpanel-mail` holds a PHP handler
(PHP 8.1 or newer) with server-side checks, spam protection, a limit of five
enquiries an hour per visitor, and a fixed recipient.

1. In cPanel, create a mailbox for the website, such as `website@your-domain`.
2. Copy the contents of `server/cpanel-mail/private` to a new folder named
   `xtra-mail` **beside** `public_html`, not inside it.
3. In that folder, copy `config.example.php` to `config.php` and fill in the
   mailbox details and the website's address.
4. Upload `server/cpanel-mail/public/enquiry.php` to `public_html/api/`.
5. Put `NEXT_PUBLIC_ENQUIRY_ENDPOINT=/api/enquiry.php` in `.env.local`, build
   again and upload `out/`.
6. Send yourself one enquiry and check that it arrives.

```
home folder
├── public_html
│   ├── index.html …      contents of out/
│   └── api/enquiry.php
└── xtra-mail             private
    ├── config.php
    └── phpmailer/
```

The form says "sent" only after the mail server accepts the message. If it does
not, the visitor keeps their text and is offered an email draft or a call.

## Credits

Mona Sans typeface, SIL Open Font License (`src/fonts/OFL.txt`). GSAP,
standard no-charge licence. PHPMailer 6.10, LGPL 2.1 (`server/cpanel-mail/private/phpmailer/LICENSE`).
