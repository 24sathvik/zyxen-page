
ZYXEN - Figma-based starter exported project
-------------------------------------------

This project is an automatic reproduction of the designs you provided (images).
It includes:
- Next.js app (React)
- Tailwind CSS for styling
- Framer Motion for animations
- Custom cursor, dark/light mode, 3D tilt cards, scroll animations
- Placeholder assets copied from the images you uploaded

How to run locally:
1. cd zyxen-figma
2. npm install
3. npm run dev
4. open http://localhost:3000

Deploy to Vercel (one-click)
1. Create a GitHub repository and push this project to it.
2. Go to https://vercel.com/new and "Import Project" from your GitHub repo.
3. Vercel will auto-detect Next.js — click "Deploy".
4. After deployment, your site will be live on a vercel.app domain.

Note: For a true one-click button you can add a GitHub "Import" badge, but you need the repository hosted on GitHub.

Files to check:
- public/assets: your uploaded PNGs are used as placeholders
- components/: reusable components including Cursor, Card, ThemeToggle
- vercel.json: Vercel config

If you'd like, I can:
- Create a GitHub repo from this ZIP (I cannot push to your account, but I can provide exact commands)
- Generate a ready-made GitHub workflow for auto-deploy
