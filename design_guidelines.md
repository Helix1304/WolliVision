# Design Guidelines for wolli.ai 1:1 Clone

## Design Approach
**Reference-Based Approach**: Create a pixel-perfect clone of wolli.ai with exact specifications provided. This is a complete KI-Marketing platform requiring precise adherence to established design specifications.

## Color Palette

### Primary Colors
- **Primary Accent (wolli-dark)**: `#000033` - Dark blue/black for primary CTAs, headers, main buttons
- **Secondary Accent (wolli-green)**: `#00CC99` - Bright turquoise/green for interactive app elements, success states, focus rings

### Background Colors
- **Hero Background (wolli-mint)**: `#E0FFE0` - Very light mint green for landing page hero section
- **Quick-Start Background (wolli-lavender)**: `#E6E0FF` - Very light lavender for quick-start guide hero section
- **White**: `#FFFFFF` - Component backgrounds, cards, forms
- **Light Gray**: `#F9FAFB` - Tool selection area background

### Text Colors
- **Primary Text (wolli-text)**: `#000000` - Headings and main text
- **Secondary Text (wolli-subtle)**: `#333333` - Secondary text, footer links, descriptions

## Typography
- **Font Family**: 'Inter' from Google Fonts throughout entire project
- **H1 (Landing Hero)**: text-6xl, font-extrabold (800 weight)
- **H2 (Section Titles)**: text-4xl, font-bold (700 weight)
- **Hero Subtitle**: text-xl, font-normal (400 weight), leading-relaxed
- **Navigation/Buttons**: text-base, font-medium (500 weight)

## Layout System
Use Tailwind spacing primitives: 2, 3, 4, 6, 8, 12, 16, 20, 24 units for consistent spacing throughout.

## Component Library

### Header Component
- **Position**: Fixed/sticky at top
- **Background**: White with subtle bottom border
- **Logo**: Left-aligned, "wolli.ai" text in wolli-dark
- **Navigation**: Center-right aligned links (Features, Pricing, Über uns)
- **Login Button**: White background, wolli-dark text, wolli-dark border, px-4 py-2, rounded-lg
- **"Jetzt bestellen" Button**: wolli-dark background, white text, px-4 py-2, rounded-lg, shadow-lg

### Form Components (Login/Register)
- **Container**: Centered (max-w-md, mx-auto), white background
- **Input Fields**: p-3, rounded-lg, border border-gray-300
- **Focus Effects** (Critical):
  - Email/Username fields: focus:ring-2 focus:ring-yellow-400
  - Password fields: focus:ring-2 focus:ring-purple-500
- **Submit Button**: Full-width, wolli-dark background, white text

### Landing Page Hero Section
- **Layout**: Two-column split
- **Left Column** (Text):
  - Background: wolli-mint gradient
  - H1: "Dein Mitarbeiter, der nie schläft und alles regelt"
  - Subtitle with detailed value proposition
  - CTA Button: "Jetzt bestellen" (wolli-dark background)
  - Two small icons with text: "Jederzeit kündbar", "24/7 einsatzbereit"
- **Right Column** (Visual):
  - Large tablet mockup showing dashboard interface
  - Image placeholder showing internal app UI

### Feature Section Cards
- **Layout**: Grid of 6-8 cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- **Card Styling**: bg-white, p-6, rounded-xl, shadow-sm, hover:shadow-md
- **Content**: Icon placeholder at top, bold title, short description text

### Dashboard Layout (3-Column Structure)

**Sidebar (Left)**:
- Width: w-16 (64px)
- Background: white, border-right border-gray-200
- Vertical icon navigation (Home, Tools, Settings)
- Hover tooltips for each icon

**Tool Selection (Middle)**:
- Width: w-80 (320px) 
- Background: bg-gray-50
- **Category Tabs**: Horizontal scrollable tabs (Kampagnen, Performance Advertising, E-Mail, Content, Social Media, WhatsApp)
- Active tab: wolli-green underline
- **Tool Cards**: Grid layout, bg-white, p-4, rounded-xl, shadow-sm, hover:shadow-md

**Arbeitsbereich (Right)**:
- Width: flex-1 (remaining space)
- Background: white
- Dynamic content area for selected tool

### Tool Interface Components

**Social Media Hero Tool**:
- Textarea for topic/product description
- Dropdown for platform selection (Instagram, Facebook, LinkedIn)
- Dropdown for tone (Professionell, Locker, Enthusiastisch)
- "Content generieren" button (wolli-green background)
- Results area: Two-column split (version history left, generated content right)

**Blog Artikel Generator**:
- Text input for keyword/topic
- Slider for length (Kurz, Mittel, Lang)
- Tag input for SEO keywords
- "Artikel generieren" button (wolli-green)
- Markdown-style output with multiple H2 sections

**Marken & Produkte Tool**:
- Brand name input
- Logo upload placeholder
- Color picker for brand primary color
- "Marke speichern" button
- Saved brands display in persistent sidebar cards

**HTML E-Mail Generator**:
- Dropdown for email type (Newsletter, Produkt-Launch, Reaktivierung)
- Text input for product URL
- "E-Mail-Code generieren" button
- Code block output with copy button

**Silicon Sampling**:
- Textarea for idea input
- "Feedback anfordern" button
- Results card showing: Potenzial, Zielgruppe percentage, Empfehlung

## Images
- **Hero Section**: Large tablet/desktop mockup image showing the wolli.ai dashboard interface (right side of hero)
- **Feature Icons**: SVG icon placeholders for each feature card
- **Tool Icons**: Small icons for each tool in the dashboard tool selection area

## Animations
Minimal animations only:
- Smooth transitions on hover states (shadow changes)
- 2-second loading spinner when "generating" content
- Fade-in for generated results

## Accessibility
- Maintain dark mode NOT required (bright, light interface throughout)
- High contrast maintained with black text on light backgrounds
- Clear focus states with colored rings on all interactive elements
- Semantic HTML structure throughout