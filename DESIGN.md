# Design System

## Theme

Warm artisan bakery meets modern social initiative. Light, tactile, and editorial in hierarchy, but structured enough to communicate dependable logistics. Physical scene: a bakery owner reviews the page in daylight between service tasks and should understand the partnership in one calm, confident scroll.

## Color

- Warm off-white: `#FAF7F2` for the primary canvas
- Dusty rose: `#E8A598` for calls to action, route moments, and the delivery van
- Deep charcoal: `#1C1C1A` for text and footer surfaces
- Muted sage: `#7A9E7E` for success and positive impact
- Soft rose wash: `#FAF0ED` for the impact narrative
- Warm line: `#D8D0C7` for rules, inputs, and route strokes

## Typography

- Display: Playfair Display for major headings and impact statements
- Body: Inter for navigation, labels, paragraphs, form controls, and buttons
- Body copy is capped near 68 characters per line
- Headings use fluid sizing and generous line-height rather than compressed tracking

## Components

- Buttons use modest radii, high contrast, and restrained movement
- Form controls are rectangular with 8px radii and clear focus rings
- Impact metrics sit in a full-width horizontal band, not floating cards
- Process steps are narrative waypoints along one continuous route
- SVG illustrations use flat fills, charcoal outlines, and minimal rounding

## Layout

- Mobile-first, with a strict content grid and asymmetry on desktop
- Full-viewport hero with text left and an object-focused illustration right
- Scroll-driven process uses a fixed narrative column and a tall route illustration on desktop
- On mobile, the route becomes a vertical reading sequence without pinning
- Sections use varied spacing and full-width color bands rather than nested cards

## Motion

- GSAP ScrollTrigger and MotionPath drive the delivery van 1:1 with scroll progress
- Entrances use short opacity and transform transitions with exponential easing
- No bounce or elastic easing except a restrained completion lift at the final waypoint
- Reduced-motion mode removes pinned scrub motion and reveals all content statically
