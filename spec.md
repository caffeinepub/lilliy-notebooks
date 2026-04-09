# LiLLiY Notebooks

## Current State
New project. Scaffolded Motoko backend (empty actor) and React frontend exist. No application logic or UI implemented yet.

## Requested Changes (Diff)

### Add
- 6-page React SPA with React Router: Home, About, Products, How It Works, Pre-Order, Contact
- Shared Navbar with LiLLiY brand name and links to all pages (mobile hamburger menu)
- Shared Footer with links, tagline, social media placeholders
- Home page: Hero section, Benefits for Students, Product Highlights (2 categories), How It Works preview (4 steps), Testimonials (3 placeholder), FAQ accordion (5 questions)
- About page: Brand story, mission, values, warm student-focused message
- Products page: Two product grids — QR Interactive Notebooks (4-5 items) and Regular Aesthetic Notebooks (4-5 items); each card has gradient placeholder image, name, description, price placeholder, preorder button
- How It Works page: 5-step visual with icons/numbers and descriptions
- Pre-Order page: Form (name, email, notebook interest dropdown, message) stored in backend; separate waitlist form (name, email) stored in backend
- Contact page: Form (name, email, message) stored in backend; confirmation message after submit
- Motoko backend: submitPreOrder, joinWaitlist, submitContact query/update calls storing form data

### Modify
- Replace empty Motoko actor with one that has three storage arrays and corresponding update functions

### Remove
- Nothing

## Implementation Plan
1. Generate Motoko backend with PreOrder, WaitlistEntry, and ContactMessage types and storage
2. Implement React frontend with React Router, shared layout (Navbar + Footer), and all 6 pages
3. Wire frontend forms to backend actor calls
4. Apply pastel design system: lavender, mint, peach, soft yellow, baby pink palette; Poppins/DM Sans font; rounded components; hover animations
