# InspirAI Dashboard Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern SaaS dashboards like Linear (clean typography), Notion (information hierarchy), and Stripe (data presentation clarity). This dashboard prioritizes readability and data comprehension for young entrepreneurs reviewing AI-generated insights.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary)**
- Background: White (#FFFFFF)
- Primary Accent: Blue 500 (59 130 246 / #3B82F6)
- Text Primary: Gray 900 (17 24 39)
- Text Secondary: Gray 600 (75 85 99)

**Component-Specific Colors**
- Success/Confidence High: Green 500 (34 197 94)
- Original Idea Box: Gray 100 background
- Refined Idea Box: Blue 50 background with Blue 500 border
- Problem Statement: Red 50 background, Red 700 text
- Pros: Green 600 text
- Cons: Red 600 text
- Opportunities: Blue 100 background

### B. Typography
- Font Family: Inter (Google Fonts fallback to system sans-serif)
- Base Size: 16px (1rem)
- Title: 2.5rem (40px), font-bold
- Subtitle: 1.5rem (24px), font-semibold
- Section Headers (h2): 1.875rem (30px), font-bold
- Card Titles (h3): 1.25rem (20px), font-semibold
- Body Text: 1rem (16px), font-normal
- Small Text/Meta: 0.875rem (14px)
- Motivation Quote: 1.125rem (18px), italic, text-gray-600

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 8, 12, 16 (p-2, p-4, p-8, mb-12, mt-16, etc.)
- Container: max-w-6xl, mx-auto, px-4 sm:px-6 lg:px-8
- Section Spacing: mb-12 between major sections
- Card Padding: p-6
- Component Gaps: gap-4 for grids, space-y-4 for vertical stacks

### D. Component Library

**Header Component**
- Centered layout with py-8
- Title + Subtitle hierarchy
- Badge Pills: Domain (blue bg, white text, rounded-full, px-4 py-2), Confidence score (green if ≥7, yellow if 4-6, red if <4, rounded-full px-3 py-1 text-sm font-semibold)
- Date: Formatted as "Month DD, YYYY" in gray-500 text-sm
- Motivation: Italic quote in gray-600, max-w-3xl centered, mt-4

**Idea Card**
- Single cohesive card with border, rounded-lg, shadow-md, bg-white, p-6
- Sections within card: Raw Idea (gray-100 bg, rounded p-4, text-gray-700, mb-4), Title (text-2xl font-bold mb-2), Refined Idea (blue-50 bg, border-l-4 border-blue-500, p-4, mb-4), Problem Statement (red-50 bg, italic, text-red-700, p-4 mb-4, border-l-4 border-red-500), Proposed Solution (bulleted list with space-y-2, pl-5), Confidence Reason (text-sm text-gray-600, mt-4, italic)

**Trends Section**
- H2 section header with mb-6
- Two-column grid on desktop (grid-cols-1 md:grid-cols-2), gap-4
- Each trend: List item with marker, text-gray-800, leading-relaxed

**Competitor Analysis (Accordion)**
- 5 expandable cards with border, rounded-lg, mb-4, overflow-hidden
- Header: Flex justify-between items-center, p-4, cursor-pointer, hover:bg-gray-50, font-semibold text-lg
- Expand icon: Rotate transition
- Content (when expanded): p-4, border-t, bg-gray-50
- Pros: List with green-600 text, space-y-2
- Cons: List with red-600 text, space-y-2
- Opportunity: Blue-100 bg, rounded, p-3, mt-4, text-blue-800

**Niches Section**
- Ordered list or card grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each niche: Card with border, rounded-lg, p-4, hover:shadow-md transition
- Bold prefix ("Niche 1:") followed by actionable description

**Footer**
- Border-top, mt-16, pt-8, text-center
- "Powered by" text in gray-600 text-sm
- Citations: Flex flex-wrap justify-center gap-4, each link underlined, text-blue-600, hover:text-blue-800, text-sm

### E. States & Interactions
- Loading: Centered spinner (animate-spin, w-8 h-8, border-4 border-blue-500 border-t-transparent rounded-full)
- Error: Centered message in red-600, border border-red-300, bg-red-50, rounded p-4
- Accordion Toggle: Smooth height transition, rotate chevron icon
- Hover: Cards get shadow-lg, links get darker shade
- Focus: Blue ring for keyboard navigation

## Responsive Behavior
- Mobile (<640px): Single column, stack all grids, reduced padding (px-4)
- Tablet (640-1024px): Two-column grids where applicable
- Desktop (>1024px): Full multi-column layouts, max-w-6xl container

## Accessibility
- Semantic HTML: header, main, section, article tags
- ARIA labels for interactive elements
- Keyboard navigation support for accordion
- Sufficient color contrast ratios (WCAG AA)
- Focus indicators on all interactive elements

## Images
**No hero image required** - This is a data-focused dashboard, not a marketing page. Visual hierarchy is achieved through typography, color-coded badges, and structured information cards.