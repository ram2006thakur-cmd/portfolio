# Ramakant Singh - Portfolio

This is a premium, minimalistic portfolio website built with Next.js 15, Tailwind CSS 4, and Framer Motion. It is designed to match the high-end aesthetic, fluid scrolling behaviors, and sleek typography of the reference website.

## Tech Stack
- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Folder Structure
- `src/app/page.tsx` - The main homepage combining all sections.
- `src/app/globals.css` - Global styles, fonts, and dark theme definitions.
- `src/components/` - All the individual UI sections:
  - `Hero.tsx` (Introduction and Main Image)
  - `About.tsx` (Bio and Parallax Image)
  - `Projects.tsx` (Project Showcase)
  - `Resume.tsx` (Experience List and Download)
  - `Contact.tsx` (Call to Action and Social Links)

## Running the Project
1. Install dependencies (if not already done):
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Adding Your Images
Create a folder named `images` inside the `public` directory (`public/images/`) and place the images you uploaded with the following names:
1. `portfolio-hero.png` - The large image with "PORTFOLIO" text.
2. `profile.png` - Your portrait photo for the About section.
3. `bharat-crm.png` - The dashboard screenshot for your project.
4. `resume-1.png` - Your resume PDF or image file.

## Editing Content
To change any text, open the respective file in `src/components/`. The text is hardcoded into the components to keep the architecture clean and performant. You can easily add more projects by adding them to the `projects` array inside `src/components/Projects.tsx`.

## Deployment
This project is 100% Vercel-ready. 
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import your GitHub repository.
4. Click **Deploy**. Vercel will automatically detect the Next.js settings and build the app.
