# Sushant Deshmukh - Architect Portfolio

A premium, static portfolio website built for a high-end architecture studio.
Designed with Next.js, Tailwind CSS, and Framer Motion.

## 🛠 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Static Export)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [Google Fonts](https://fonts.google.com/) (Manrope & Playfair Display)

## 🚀 Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

3.  **Build for production**:
    ```bash
    npm run build
    ```
    The static output will be generated in the `out/` folder (if static export is enabled in `next.config.ts`, not enabled by default but ready for it).

## 📂 Project Structure

- `app/`: Pages and Routes (Next.js App Router).
- `components/`: Reusable UI components.
  - `home/`: Home page specific components (Hero, FeaturedProjects).
  - `portfolio/`: Project grid and card components.
  - `layout/`: Navbar, Footer.
  - `ui/`: Generic UI primitives (Container, etc.).
- `data/`: Dummy data and TypeScript interfaces.
  - `projects.ts`: Project data.
  - `team.ts`: Team member data.
- `lib/`: Utility functions (`cn` for class merging).

## 🔧 Future Dynamic Conversion

This website is architected to be easily converted to a dynamic site using a Headless CMS (like Sanity, Strapi, or Contentful).

### Steps to Convert:
1.  **Replace Data Source**:
    - Currently, data is imported from `data/projects.ts` and `data/team.ts`.
    - Create a CMS client in `lib/cms.ts`.
    - Replace the imports in `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, etc., with async data fetching functions (e.g., `getProjects()`).

2.  **Enable Image Optimization**:
    - Update `next.config.ts` to allow images from your CMS domain.
    - Replace `<img>` tags with `next/image` for better performance (requires a defined width/height or fill layout).

3.  **Deploy**:
    - Deploy to Vercel or Netlify for seamless CI/CD.

## 🎨 Design Philosophy
- **Minimalism**: Clean lines and whitespace to let the architectural work stand out.
- **Typography**: Serious serif font (Playfair Display) for headings paired with a clean sans-serif (Manrope) for body text.
- **Motion**: Subtle entrance animations that emulate the feeling of moving through a space.
