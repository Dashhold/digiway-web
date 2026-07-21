# Technical Design Document

## Overview

This document provides the technical design for navigation improvements and creation of comprehensive pages for the Digiway fintech platform. The design focuses on three primary objectives:

1. **Navigation Refactoring**: Removing the "Collect Payments" menu category and optimizing the mega menu to display only "Make Payments" options
2. **Navigation Enhancement**: Improving visual design, animations, accessibility, and responsive behavior across all devices
3. **Page Creation**: Building complete, production-ready pages for all navigation items across five categories: Payments, Company, Partnerships, Resources, and Developers

The solution leverages Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion for animations, and Lucide React for icons, maintaining consistency with the existing Digiway design system featuring primary blue (#1e3a8a), emerald accent (#10b981), and neutral grays.

### Key Design Decisions

**Single Column Mega Menu**: The removal of "Collect Payments" simplifies the mega menu to a single-column layout displaying only payment disbursement options. This reduces cognitive load and provides a cleaner user experience.

**Component Reusability**: The design emphasizes reusable page section components (PageHero, FeatureGrid, TestimonialsSection, etc.) to enable rapid page composition while maintaining visual consistency across 30+ new pages.

**Accessibility-First Navigation**: All navigation interactions support keyboard navigation, screen readers, and WCAG 2.1 AA compliance with proper ARIA attributes, focus states, and semantic HTML.

**Performance Optimization**: Images use Next.js Image component with lazy loading, animations are GPU-accelerated via Framer Motion, and pages are statically generated where possible to achieve Lighthouse scores of 90+ on desktop and 80+ on mobile.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Header Component                      │
│  ┌─────────────┬──────────────┬──────────────┬────────────┐ │
│  │ Payments    │ Company      │ Partnerships │ Resources  │ │
│  │ (MegaMenu)  │ (Dropdown)   │ (Dropdown)   │ (Dropdown) │ │
│  └─────────────┴──────────────┴──────────────┴────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js App Router                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  /payments/[slug]/page.tsx (7 routes)                │   │
│  │  /company/[slug]/page.tsx (4 routes)                 │   │
│  │  /partnerships/[slug]/page.tsx (4 routes)            │   │
│  │  /resources/[slug]/page.tsx (4 routes)               │   │
│  │  /developers/[slug]/page.tsx (4 routes)              │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Reusable Page Section Components                │
│  ┌──────────┬─────────────┬──────────────┬──────────────┐  │
│  │ PageHero │ FeatureGrid │ Testimonials │ CTABanner    │  │
│  ├──────────┼─────────────┼──────────────┼──────────────┤  │
│  │ Benefits │ ContentSect │ StepsSection │ FAQAccordion │  │
│  └──────────┴─────────────┴──────────────┴──────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Navigation State Management

The navigation system uses React hooks for state management:

- **Desktop Navigation**: Hover-based interactions with 150ms delay on menu close to prevent accidental dismissal
- **Mobile Navigation**: Click-based accordion with smooth height animations and body scroll lock when menu is open
- **Active State Tracking**: Current route detection to highlight the active navigation item

### Route Structure

```
/payments/
  ├── bulk-payouts
  ├── vendor-payments
  ├── bill-payments
  ├── salary-disbursements
  ├── tax-payments
  ├── invoicing
  └── rental-payments

/company/
  ├── about
  ├── careers
  ├── press
  └── contact

/partnerships/
  ├── banks
  ├── affiliates
  ├── technology
  └── developers

/resources/
  ├── blog
  ├── case-studies
  ├── webinars
  └── help

/developers/
  ├── documentation
  ├── api-reference
  ├── sdks
  └── integration
```

## Components and Interfaces

### Navigation Components

#### Header Component (Updated)

**Location**: `src/components/Header.tsx`

**Purpose**: Main navigation header with desktop mega menu, dropdowns, and mobile accordion menu

**Key Changes**:
- Update navigation links to point to new page routes
- Remove all references to "Collect Payments" menu items
- Adjust mega menu width for single-column layout
- Add active state highlighting based on current route

**TypeScript Interface**:

```typescript
interface NavItem {
  label: string;
  hasMegaMenu?: boolean;
  hasDropdown?: boolean;
  hasPartnershipsDropdown?: boolean;
  items?: DropdownItem[];
  href?: string;
}

interface DropdownItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}
```

#### MegaMenu Component (Updated)

**Location**: `src/components/megamenu/MegaMenu.tsx`

**Purpose**: Displays payment disbursement options in a single-column layout

**Key Changes**:
- Remove "Collect Payments" column rendering logic
- Adjust container width from 680px (two columns) to 360px (single column)
- Update menuData to include only "Make Payments" items
- Update all href attributes to point to new payment page routes

#### menuData.ts (Updated)

**Location**: `src/components/megamenu/menuData.ts`

**Key Changes**:
- Remove `megaMenuData[0]` (Collect Payments column)
- Update all payment item hrefs to use new route structure
- Ensure icon assignments match each payment type

### Reusable Page Section Components

#### PageHero Component

**Location**: `src/components/page-sections/PageHero.tsx`

**Purpose**: Configurable hero section for all pages with title, description, background variant, and CTA buttons

```typescript
interface PageHeroProps {
  title: string;
  description: string;
  backgroundVariant?: 'blue' | 'emerald' | 'gradient' | 'light';
  ctaButtons?: {
    primary?: { text: string; href: string; };
    secondary?: { text: string; href: string; };
  };
  badge?: {
    text: string;
    variant?: 'success' | 'info' | 'warning';
  };
}
```

**Features**:
- Animated entrance with staggered fade-in effects (600ms duration)
- Background decorative elements matching Digiway's abstract geometric style
- Responsive typography (32px-52px heading size based on viewport)
- Optional badge for status or category indicators

#### FeatureGrid Component

**Location**: `src/components/page-sections/FeatureGrid.tsx`

**Purpose**: Grid layout displaying features with icons, titles, and descriptions

```typescript
interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor?: string;
}

interface FeatureGridProps {
  title?: string;
  subtitle?: string;
  features: FeatureItem[];
  columns?: 2 | 3 | 4;
  variant?: 'cards' | 'minimal' | 'bordered';
}
```

**Features**:
- Responsive grid (1 column mobile, 2-4 columns desktop based on prop)
- Icon with colored background circle matching Digiway's design patterns
- Hover animations with subtle lift effect
- Scroll-triggered entrance animations

#### BenefitsSection Component

**Location**: `src/components/page-sections/BenefitsSection.tsx`

**Purpose**: Highlights key benefits with checkmarks or icons in list or grid format

```typescript
interface Benefit {
  icon?: LucideIcon;
  title: string;
  description: string;
}

interface BenefitsSectionProps {
  title: string;
  subtitle?: string;
  benefits: Benefit[];
  layout?: 'list' | 'grid';
  backgroundVariant?: 'white' | 'light-blue' | 'light-gray';
}
```

#### TestimonialsSection Component

**Location**: `src/components/page-sections/TestimonialsSection.tsx`

**Purpose**: Displays customer testimonials with author details and company information

```typescript
interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  rating?: number;
}

interface TestimonialsSectionProps {
  title?: string;
  testimonials: Testimonial[];
  variant?: 'cards' | 'carousel' | 'masonry';
}
```

#### ContentSection Component

**Location**: `src/components/page-sections/ContentSection.tsx`

**Purpose**: Flexible content section with heading, body text, and optional image

```typescript
interface ContentSectionProps {
  heading: string;
  body: string | React.ReactNode;
  imagePosition?: 'left' | 'right' | 'none';
  imageSrc?: string;
  imageAlt?: string;
  backgroundVariant?: 'white' | 'light-blue' | 'light-gray';
  ctaButton?: {
    text: string;
    href: string;
    variant?: 'primary' | 'secondary';
  };
}
```

#### StepsSection Component

**Location**: `src/components/page-sections/StepsSection.tsx`

**Purpose**: Displays step-by-step process or guide with numbered steps

```typescript
interface Step {
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface StepsSectionProps {
  title: string;
  subtitle?: string;
  steps: Step[];
  variant?: 'numbered' | 'icons' | 'minimal';
}
```

#### FAQAccordion Component

**Location**: `src/components/page-sections/FAQAccordion.tsx`

**Purpose**: Expandable FAQ accordion with smooth animations

```typescript
interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title?: string;
  items: FAQItem[];
  variant?: 'default' | 'bordered' | 'minimal';
}
```

#### CTABanner Component

**Location**: `src/components/page-sections/CTABanner.tsx`

**Purpose**: Call-to-action banner encouraging user conversion

```typescript
interface CTABannerProps {
  heading: string;
  description?: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  backgroundVariant?: 'blue' | 'emerald' | 'gradient';
}
```

### Page Components

Each page category follows a consistent structure:

```typescript
// Example: /payments/bulk-payouts/page.tsx
export default function BulkPayoutsPage() {
  return (
    <main>
      <Header />
      <PageHero {...heroConfig} />
      <FeatureGrid {...featuresConfig} />
      <BenefitsSection {...benefitsConfig} />
      <StepsSection {...stepsConfig} />
      <TestimonialsSection {...testimonialsConfig} />
      <FAQAccordion {...faqConfig} />
      <CTABanner {...ctaConfig} />
      <Footer />
    </main>
  );
}

// SEO Metadata
export const metadata: Metadata = {
  title: "Bulk Payouts | Digiway",
  description: "Process mass payments instantly with Digiway's bulk payout API...",
  openGraph: {
    title: "Bulk Payouts | Digiway",
    description: "Process mass payments instantly with Digiway's bulk payout API...",
    images: ["/og-bulk-payouts.jpg"],
  },
};
```

## Data Models

### Navigation Data Model

```typescript
// src/types/navigation.ts

export interface MenuItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export interface NavCategory {
  label: string;
  hasMegaMenu?: boolean;
  hasDropdown?: boolean;
  hasPartnershipsDropdown?: boolean;
  items?: MenuItem[];
  href?: string;
}

export interface MegaMenuColumn {
  title: string;
  items: MenuItem[];
  ctaText: string;
  ctaHref: string;
}
```

### Page Content Data Model

```typescript
// src/types/pageContent.ts

export interface PageContent {
  hero: {
    title: string;
    description: string;
    backgroundVariant: 'blue' | 'emerald' | 'gradient' | 'light';
    badge?: { text: string; variant: string; };
    ctaButtons?: {
      primary?: { text: string; href: string; };
      secondary?: { text: string; href: string; };
    };
  };
  features?: FeatureItem[];
  benefits?: Benefit[];
  steps?: Step[];
  testimonials?: Testimonial[];
  faq?: FAQItem[];
  cta: {
    heading: string;
    description: string;
    primaryButton: { text: string; href: string; };
    secondaryButton?: { text: string; href: string; };
  };
}

// Page content will be stored as JSON or TypeScript objects
// Location: src/content/[category]/[page].ts
```

### SEO Metadata Model

```typescript
// src/types/seo.ts

export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  openGraph: {
    title: string;
    description: string;
    image: string;
    type: string;
  };
  twitter: {
    card: 'summary_large_image';
    title: string;
    description: string;
    image: string;
  };
  canonical?: string;
}
```

## Error Handling

### Navigation Error Scenarios

**Broken Link Detection**: All navigation links will be validated during build time to ensure no 404 errors. TypeScript type checking will prevent invalid route references.

**State Management Errors**: Navigation state (open/closed menus, active dropdowns) uses React useState hooks with defensive checks:

```typescript
// Prevent multiple menus open simultaneously
const handleMegaMenuEnter = () => {
  setOpenDropdown(null); // Close other dropdowns first
  clearTimeout(megaMenuTimeout); // Clear existing timeout
  const timeout = setTimeout(() => setMegaMenuOpen(true), 100);
  setMegaMenuTimeout(timeout);
};
```

**Mobile Menu Scroll Lock**: When mobile menu is open, body scroll is prevented using CSS:

```typescript
useEffect(() => {
  if (mobileOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
  return () => {
    document.body.style.overflow = 'auto';
  };
}, [mobileOpen]);
```

### Page Loading Error Handling

**Image Load Failures**: Next.js Image component provides built-in error handling with fallback behavior. All images include descriptive alt text for accessibility.

**Content Loading States**: For dynamic content (blog posts, case studies, webinars), loading skeletons will be displayed:

```typescript
{isLoading ? (
  <div className="animate-pulse space-y-4">
    <div className="h-8 bg-gray-200 rounded w-3/4"></div>
    <div className="h-4 bg-gray-200 rounded w-full"></div>
    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
  </div>
) : (
  <ContentDisplay content={content} />
)}
```

**Form Validation Errors**: Contact form and partner application forms will display field-specific validation errors:

```typescript
interface FormError {
  field: string;
  message: string;
}

// Display errors inline with fields
{errors.email && (
  <p className="text-red-600 text-xs mt-1">{errors.email}</p>
)}
```

### Fallback Strategies

**Animation Fallbacks**: Users with `prefers-reduced-motion` enabled will see instant transitions without animations:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Network Error Recovery**: If external resources fail to load (fonts, CDN assets), the application will gracefully degrade to system fonts and cached assets.

## Correctness Properties

**Note**: This section is typically used to define universal properties for property-based testing (PBT). However, PBT is not applicable to this feature for the following reasons:

### Why Property-Based Testing Does Not Apply

The property-based testing approach is designed for features with universal properties that hold across a wide range of inputs—typically pure functions with clear input/output behavior such as parsers, serializers, data transformations, and algorithms.

**This feature does NOT meet the criteria for property-based testing because:**

1. **UI Rendering**: Navigation components and page layouts are visual elements that render specific content. There are no universal properties like "for any navigation state, X should hold"—instead, we have specific expected behaviors like "when hovering over Payments, the mega menu should appear."

2. **Event-Driven Interactions**: Navigation clicks, hover states, and keyboard events are discrete user interactions with specific expected outcomes, not continuous functions over an input domain suitable for property testing.

3. **Static Content Display**: Page sections display predetermined content without data transformations that would benefit from testing across randomized inputs.

4. **Configuration Changes**: Removing the "Collect Payments" menu is a one-time structural change, not algorithmic logic requiring property verification.

5. **No Testable Invariants**: The feature lacks mathematical invariants or round-trip properties (e.g., "for any valid input X, some condition holds").

### Alternative Testing Approach

Since property-based testing is not applicable, this feature will be validated using:
- **Unit tests** for component behavior with specific examples
- **Integration tests** for navigation flows
- **Visual regression tests** for UI consistency
- **Accessibility tests** for keyboard and screen reader support  
- **Performance tests** for load times and animation smoothness

Detailed testing strategies are provided in the Testing Strategy section below.

## Testing Strategy

### Testing Approach for Navigation Improvements and Pages

This feature involves primarily **UI rendering, navigation interactions, and page content display** rather than complex business logic or data transformations. Therefore, **property-based testing (PBT) is NOT appropriate** for this feature.

**Rationale for Excluding PBT**:

1. **UI Rendering**: The navigation menu, dropdowns, and page layouts are visual components that don't have universal properties suitable for property-based testing.

2. **User Interactions**: Navigation clicks, hover states, and mobile menu toggles are specific event-driven behaviors best validated with example-based tests.

3. **Content Display**: Page sections display static or semi-static content without complex transformations that would benefit from testing across random input ranges.

4. **Configuration Changes**: Removing "Collect Payments" and updating navigation links are one-time configuration updates, not algorithmic logic requiring property verification.

### Recommended Testing Strategies

#### Unit Testing (Primary Strategy)

**Component Unit Tests** using Jest and React Testing Library:

- **Navigation Component Tests**:
  - Verify navigation items render correctly
  - Test dropdown open/close on hover and click
  - Verify mobile menu toggle functionality
  - Test keyboard navigation (Tab, Enter, Escape)
  - Verify active state highlighting for current route
  - Test body scroll lock when mobile menu is open

- **Page Section Component Tests**:
  - Verify PageHero renders with all prop variations
  - Test FeatureGrid with different column configurations
  - Verify TestimonialsSection displays all testimonials
  - Test FAQAccordion expand/collapse behavior
  - Verify CTABanner renders buttons correctly

- **Accessibility Tests**:
  - Verify ARIA attributes are present (aria-expanded, aria-label)
  - Test focus order matches visual layout
  - Verify keyboard navigation works for all interactive elements
  - Test screen reader announcements using jest-axe

**Example Test Structure**:

```typescript
// Header.test.tsx
describe('Header Navigation', () => {
  it('renders all navigation categories', () => {
    render(<Header />);
    expect(screen.getByText('Payments')).toBeInTheDocument();
    expect(screen.getByText('Company')).toBeInTheDocument();
    expect(screen.getByText('Partnerships')).toBeInTheDocument();
    expect(screen.getByText('Resources')).toBeInTheDocument();
    expect(screen.getByText('Developers')).toBeInTheDocument();
  });

  it('opens mega menu on Payments hover', async () => {
    render(<Header />);
    const paymentsButton = screen.getByText('Payments');
    fireEvent.mouseEnter(paymentsButton);
    
    await waitFor(() => {
      expect(screen.getByText('Make Payments')).toBeVisible();
    });
  });

  it('closes mega menu after delay on mouse leave', async () => {
    render(<Header />);
    const paymentsButton = screen.getByText('Payments');
    fireEvent.mouseEnter(paymentsButton);
    await waitFor(() => expect(screen.getByText('Make Payments')).toBeVisible());
    
    fireEvent.mouseLeave(paymentsButton);
    await waitFor(() => {
      expect(screen.queryByText('Make Payments')).not.toBeVisible();
    }, { timeout: 200 });
  });

  it('highlights active navigation item based on current route', () => {
    // Mock usePathname to return /payments/bulk-payouts
    render(<Header />);
    const paymentsLink = screen.getByText('Payments');
    expect(paymentsLink).toHaveClass('text-emerald-600'); // Active state class
  });

  it('toggles mobile menu on button click', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText('Toggle menu');
    
    fireEvent.click(menuButton);
    expect(screen.getByRole('navigation')).toBeVisible();
    
    fireEvent.click(menuButton);
    expect(screen.queryByRole('navigation')).not.toBeVisible();
  });

  it('supports keyboard navigation with Tab and Enter', () => {
    render(<Header />);
    const paymentsButton = screen.getByText('Payments');
    
    paymentsButton.focus();
    expect(paymentsButton).toHaveFocus();
    
    fireEvent.keyDown(paymentsButton, { key: 'Enter' });
    expect(screen.getByText('Make Payments')).toBeVisible();
    
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('Make Payments')).not.toBeVisible();
  });
});
```

#### Integration Testing

**Page Route Tests**:
- Verify all 23 new page routes render without 404 errors
- Test navigation from header to each page route
- Verify page metadata (title, description) is correct for each route

**End-to-End User Flows**:
- Navigate from homepage → Payments dropdown → Bulk Payouts page
- Verify mobile menu opens → expand Payments → click Vendor Payments
- Navigate to Company → About → verify content displays
- Test form submission on Contact page

#### Visual Regression Testing (Recommended)

Use **Percy** or **Chromatic** for visual regression tests:
- Capture screenshots of navigation in open/closed states
- Verify hover states and animations render correctly
- Test responsive layouts at mobile, tablet, and desktop breakpoints
- Compare before/after removing "Collect Payments" menu

#### Performance Testing

**Lighthouse Audits**:
- Target: Desktop performance score ≥90, Mobile ≥80
- Verify First Contentful Paint (FCP) < 1.5s
- Verify Largest Contentful Paint (LCP) < 2.5s
- Check for layout shifts (CLS < 0.1)

**Bundle Size Analysis**:
- Monitor JavaScript bundle size after adding new pages
- Use Next.js Bundle Analyzer to identify large dependencies
- Ensure code splitting keeps initial page load under 200KB

#### Accessibility Testing

**Automated Accessibility Audits**:
- Run `jest-axe` on all components
- Verify WCAG 2.1 AA compliance using Lighthouse accessibility audit
- Test keyboard navigation manually and with automated tools

**Manual Testing**:
- Test with screen readers (NVDA, JAWS, VoiceOver)
- Verify all interactive elements are keyboard accessible
- Test with browser zoom at 200%

### Test Coverage Goals

- **Unit Tests**: 80% coverage for navigation components and page sections
- **Integration Tests**: All 23 new page routes verified
- **Accessibility Tests**: 100% of interactive elements tested for keyboard access
- **Visual Regression**: Baseline screenshots for all navigation states and key pages

### Testing Tools

- **Jest**: JavaScript testing framework
- **React Testing Library**: Component testing utilities
- **jest-axe**: Automated accessibility testing
- **Playwright** or **Cypress**: End-to-end testing
- **Percy/Chromatic**: Visual regression testing
- **Lighthouse CI**: Automated performance and accessibility audits

