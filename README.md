# ABM Infotech

ওয়েবসাইট তৈরি, ভিডিও অ্যাড এবং সব ধরনের ডিজিটাল ও অ্যাড সলিউশনের জন্য আধুনিক, প্রিমিয়াম এবং দ্বিভাষিক (বাংলা ও ইংরেজি) এজেন্সি ওয়েবসাইট।
A modern, responsive, bilingual (Bengali primary + English toggle) digital agency website for **ABM Infotech** built with React, TypeScript, Vite, and Tailwind CSS.

## দ্রুত শুরু (Quick Start)

```bash
npm install
npm run dev
```

প্রোডাকশন বিল্ডের জন্য:

```bash
npm run build
```

## প্রজেক্ট কাঠামো (Project Structure)

- `src/config/brand.ts` — ব্র্যান্ডের নাম, ইমেইল, ফোন, WhatsApp নম্বর ও ফর্ম ব্যাকএন্ড সেটিংস (এখান থেকে বদলালে পুরো সাইটে আপডেট হয়)।
- `src/data/content.ts` — সব বাংলা ও ইংরেজি কনটেন্ট (নেভিগেশন, হিরো, ৯টি সেবা, নমুনা পোর্টফোলিও, ৫ ধাপের প্রক্রিয়া, প্যাকেজ, ডেমো রিভিউ, FAQ)।
- `src/lib/contactApi.ts` — যোগাযোগ ফর্মের সাবমিশন হ্যান্ডলার (বর্তমানে ডেমো মোডে চালু; `brand.ts`-এ API এন্ডপয়েন্ট বসালেই লাইভ হবে)।
- `src/index.css` — গাঢ় নেভি/কালো থিম, নীল-বেগুনি অ্যাকসেন্ট, `Hind Siliguri` + `Plus Jakarta Sans` ফন্ট এবং অ্যানিমেশন।
- `src/pages/` — সব পেজ (`/`, `/services`, `/portfolio`, `/process`, `/packages`, `/about`, `/faq`, `/contact`)।
- `src/components/` — পুনর্ব্যবহারযোগ্য UI, Layout এবং Homepage সেকশন কম্পোনেন্ট।

## একসাথে কাজ করার নিয়ম (Collaboration Workflow)

1. কাজ শুরুর আগে সর্বশেষ কোড আনুন:
   ```bash
   git pull
   ```
2. প্রয়োজনীয় পরিবর্তন করে লোকাল প্রিভিউ ও বিল্ড যাচাই করুন:
   ```bash
   npm run dev
   npm run build
   ```
3. পরিবর্তন সেভ করে GitHub-এ পাঠান:
   ```bash
   git add .
   git commit -m "সংক্ষিপ্ত পরিবর্তনের বিবরণ"
   git push
   ```
