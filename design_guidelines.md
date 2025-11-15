# Plant Disease Detection Website - Design Guidelines

## Design Approach
**Hybrid System-Based Approach**: Combining Material Design's feedback-rich patterns with botanical inspiration from nature-focused applications like PlantNet and iNaturalist. This creates a professional, trustworthy interface suitable for an academic project while maintaining visual appeal for plant enthusiasts.

## Design Principles
1. **Scientific Credibility**: Clean, organized layouts that inspire confidence in AI diagnosis
2. **Natural Aesthetics**: Botanical theme with organic shapes and nature-inspired elements
3. **Clear Information Hierarchy**: Diagnosis results must be immediately scannable
4. **Progressive Disclosure**: Show complexity only when needed

---

## Typography

**Font Stack**: 
- Primary: Inter (via Google Fonts) - clean, modern sans-serif for UI elements
- Secondary: 'Playfair Display' for elegant headings and hero section

**Hierarchy**:
- Hero Headline: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Card Titles: text-xl, font-semibold
- Body Text: text-base, font-normal
- Captions/Meta: text-sm, text-gray-600

---

## Layout System

**Spacing Scale**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-6 to gap-8
- Button padding: px-6 py-3

**Container Strategy**:
- Max width: max-w-6xl for main content
- Full-width sections with inner containers
- Single column on mobile, thoughtful multi-column on desktop

---

## Component Library

### Hero Section
- Centered layout with botanical gradient background (green-to-emerald or teal gradients)
- Large hero headline emphasizing "AI-Powered Plant Health Analysis"
- Subtitle explaining instant diagnosis capability
- Three feature cards arranged horizontally (desktop) / stacked (mobile):
  - Instant Diagnosis (with leaf/sparkles icon)
  - Expert Treatment (with shield icon)
  - Prevention Tips (with heart icon)
- Each card: icon, bold title, brief description, subtle border, hover lift effect

### Image Upload Interface
**Two States**:

1. **Empty State** (Drag & Drop Zone):
   - Large dashed border rounded container (h-96)
   - Centered upload icon (large, 64px+)
   - "Drag and drop plant image" primary text
   - "or click to browse" secondary text
   - "Use Camera" button option (if applicable)
   - Subtle hover state with color shift

2. **Preview State**:
   - Selected image displayed at medium size (max-h-96)
   - Rounded corners on image
   - "Analyze Plant" primary CTA button below image
   - "Change Image" secondary option

### Loading State
- Full-screen or section overlay with semi-transparent backdrop
- Centered animated spinner (rotate animation)
- "Analyzing your plant..." message with leaf icon
- Progress indication if possible

### Diagnosis Results Card
**Healthy Plant Layout**:
- Large checkmark icon with green success color
- "Healthy Plant" headline with confidence percentage
- Plant type identification
- Care tips section with icon bullets
- Light green background tint

**Diseased Plant Layout**:
- Alert icon with amber/red warning color
- Disease name as headline with severity badge
- Confidence level indicator (progress bar or percentage)
- Sections clearly divided:
  - Symptoms (with bullet points and icons)
  - Treatment Recommendations (numbered steps)
  - Prevention Tips (icon bullets)
- Appropriate severity color coding (amber for moderate, red for severe)

### Recent Diagnoses Section
- Grid layout: 3 columns desktop, 2 tablet, 1 mobile
- Each card contains:
  - Thumbnail image (aspect-square, rounded)
  - Plant type text
  - Disease status (healthy/diseased) with icon
  - Timestamp
  - Hover effect: subtle shadow and lift

### Navigation/Header
- Transparent or light background
- Logo/title: "PlantDoctor AI" with leaf icon
- "Capstone Project" info button (triggers modal)
- Sticky positioning for easy access

### Modal (Capstone Project Info)
- Centered overlay with backdrop blur
- Close button (X icon) top-right
- Team member information with simple layout
- Smooth enter/exit animations

---

## Visual Treatment

**No specific colors defined** - colors will be specified later. Focus on:
- Clear contrast between sections
- Appropriate semantic indicators (success/warning states)
- Botanical/nature-inspired gradient treatments
- Subtle shadows for depth (shadow-md, shadow-lg)

---

## Interactions & Animations

**Minimal, Purposeful Motion**:
- Smooth page transitions using framer-motion (fade and slide)
- Card hover: subtle scale (1.02) and shadow increase
- Button interactions: minimal scale on press
- Loading spinner: continuous rotation
- Modal: fade backdrop + scale content on enter/exit
- Diagnosis results: slide-up entrance with slight delay

**Critical**: Avoid excessive motion - prioritize clarity over flashiness

---

## Images

**Hero Section**: Large background with botanical gradient overlay (forest/plants softly blurred) - NOT a specific photo but a gradient treatment with subtle texture

**Plant Images**: User-uploaded images are the primary visual content
- Display at appropriate sizes for analysis (not too small)
- Maintain aspect ratios
- Rounded corners (rounded-lg)

**Icons**: Use Lucide React icon library throughout for consistency
- Leaf, Upload, Camera, Loader2, AlertCircle, CheckCircle2, Sparkles, Shield, Heart, X

---

## Responsive Behavior

- Mobile: Single column, stacked layouts, full-width cards
- Tablet: 2-column grids where appropriate
- Desktop: 3-column grids for features/history, wider containers
- Touch-friendly button sizes (min 44px height)
- Readable text sizes across all devices

---

## Accessibility

- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for all images
- Sufficient color contrast for text
- Focus states on interactive elements
- Screen reader-friendly status announcements for diagnosis results
- Keyboard navigation support