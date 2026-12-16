# Akonuche
Inclusive educational tutoring marketplace (front end, connected to ../backend). React + Vite, Bootstrap 5 and Tailwind CSS.

    npm install
    # start the back end first (see ../backend)
    npm run dev        # then open the address it prints (http://localhost:5173)

## Demo logins (created by "npm run seed" in the backend folder)
| Account | Email | Password |
|---|---|---|
| Student | student@akonuche.ng | Demo#2026 |
| Parent | parent@akonuche.ng | Demo#2026 |
| Tutor | tutor@akonuche.ng | Demo#2026 |
| Organisation | org@akonuche.ng | Demo#2026 |
| Admin (use /#/admin-login) | admin@akonuche.ng | Admin#2026 |

## Folders
- src/pages: one file per page; src/pages/dashboards: one per account type
- src/components: reusable pieces (Navbar, Footer, HeroSlider, Loader ...)
- src/data: all sample content (tutors, subjects, FAQs, blog, policies)
- src/assets/img: illustrations. Replace any with a photo of the same file name (e.g. hero-classroom.jpg)
- src/context: login (AuthContext) and light/dark (ThemeContext)

## Bootstrap + Tailwind together
All Tailwind classes start with `tw-` (see tailwind.config.js) so they never clash with Bootstrap.
