# Kōgetsu Website - Maintenance & Deployment Guide

This guide is designed for the agency and the restaurant owner to understand how to manage, maintain, and deploy the new Kōgetsu Next.js website.

## 1. How to Update Content
Since the website is built with a modern React framework (Next.js) for maximum performance, content is updated directly in the codebase.

### Updating the Menu
The menu is a static list located in `src/app/menu/page.tsx`.
- To change a dish, simply open the file and edit the text inside the `<li>` tags (e.g., changing `<li>Uni (Sea Urchin)</li>` to your new seasonal item).
- To update the fixed omakase price, scroll to the bottom of the file and change the `$185` text.

### Updating the Gallery
Images are stored in the `public/` directory.
- To swap an image, add your new image to the `public/` folder.
- Open `src/app/gallery/page.tsx` and update the `src` property in the `images` array (e.g., `src: "/your-new-image.jpg"`).

### Updating Contact & Hours
- Open `src/app/contact/page.tsx` to update the address, phone number, email, or seating times.
- Note: Seating times are also referenced in the Reservation form (`src/app/reserve/page.tsx`). If you change from 5:30 PM / 8:30 PM, make sure to update it in the reservation file as well.

## 2. Deployment to Live Hosting
For the fastest performance and easiest management, we highly recommend deploying this Next.js site to **Vercel** or **Netlify**.

1. Create a free account at [Vercel](https://vercel.com).
2. Push this project's code to a GitHub, GitLab, or Bitbucket repository.
3. In Vercel, click "Add New Project" and import your repository.
4. Vercel will automatically detect that it's a Next.js project. Click "Deploy".
5. Once deployed, you can assign your custom domain (e.g., kogetsu.com) in the Vercel project settings under "Domains".

## 3. SEO & Performance
- **Metadata**: Basic SEO metadata is configured. You can edit the global tags in `src/app/layout.tsx`. Page-specific tags are located at the top of each page file.
- **Sitemap/Robots**: The site automatically generates a `sitemap.xml` and `robots.txt` based on the configuration in `src/app/sitemap.ts` and `src/app/robots.ts`.

## 4. Post-Launch Support
For the Reservation Form, it is currently built as a high-fidelity frontend UI. Once a backend or third-party reservation system (like OpenTable, SevenRooms, or Resy) is chosen, the form submission handler in `src/app/reserve/page.tsx` (`handleSubmit`) can be wired up to send the data securely to that service.
