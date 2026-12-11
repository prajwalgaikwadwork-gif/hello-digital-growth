# HELLO Digital Growth website

React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide.

    npm install
    npm run dev       # local preview
    npm run build     # type-check + production build into dist/
    npm run preview   # serve the production build

Edit before publishing:
- `src/config.ts`: set CONTACT_EMAIL (currently a placeholder) and location.
- `src/data.ts`: audiences and their funnels, services, capabilities, projects, process and copy.
  When a project has real results, change its status and add the evidence in the project entry.
- The hero choice is stored in the URL (`?for=industrial`) and a selected project in the hash (`#work-n8n`), so both can be shared.
