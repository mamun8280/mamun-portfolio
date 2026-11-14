# Mamun Portfolio (Next.js)

এটি একটি responsive Next.js App Router portfolio starter। এতে Home page, mobile navigation, skill groups, experience, education, তিনটি project card, প্রতিটি project-এর details page, contact information এবং Resume download link আছে।

## চালানোর নিয়ম

1. ZIP ফাইল Extract করো।
2. VS Code-এ `mamun-portfolio` folder Open করো।
3. Terminal-এ চালাও:

```bash
npm install
npm run dev
```

4. Browser-এ `http://localhost:3000` open করো।

## Vercel-এ Deploy

1. GitHub-এ নতুন repository তৈরি করো।
2. এই folder-এর সব file repository-তে push করো।
3. Vercel-এ গিয়ে **Add New → Project** নির্বাচন করো।
4. নতুন GitHub repository Import করে **Deploy** চাপো।
5. Deploy শেষ হলে Vercel live URL দেবে।

## নিজের তথ্য পরিবর্তন

- নাম, contact, education, about এবং skills: `app/page.tsx`
- Project name, description, stack, links, features: `lib/projects.ts`
- Profile photo: `public/profile.jpg` (এই ফাইলটি নিজের নতুন ছবি দিয়ে replace করা যাবে; একই নাম রাখবে)
- Resume: `public/Mamun_Resume.pdf` (নতুন CV দিলে এই ফাইলটি replace করো; নাম একই রাখবে)
- Colors, fonts size ও layout: `app/globals.css` (একদম উপরে `:root` এ color token আছে: `--cobalt`, `--indigo`, `--sun`)
- Fonts (Bricolage Grotesque + Figtree): `app/layout.tsx`
- Navbar, Footer, Email copy button: `components/` folder

## গুরুত্বপূর্ণ

- Portfolio-তে বর্তমানে নাম `MAMUN` রাখা হয়েছে। চাকরির আবেদনের আগে সার্টিফিকেট অনুযায়ী পূর্ণ নাম বসাবে।
- Portfolio-তে Phone ও Email public থাকবে, কারণ assignment-এ contact information চাওয়া হয়েছে।
- Project detail page-এ “Potential improvements” অংশগুলো ভবিষ্যৎ পরিকল্পনার suggestion; এগুলো এখনকার live feature বলে দাবি করা হয়নি।
- Live deployment তোমার Vercel account থেকে করতে হবে। এই ZIP নিজে থেকে public website-এ deploy হয় না।
