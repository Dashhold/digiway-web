# Implementation Plan: Navigation Improvements and Pages

## Overview

This implementation plan breaks down the navigation improvements and page creation feature into discrete coding tasks. The approach prioritizes removing the "Collect Payments" menu first, then enhancing navigation interactions, and finally creating reusable page components followed by individual page implementations across five categories (Payments, Company, Partnerships, Resources, Developers).

The implementation uses TypeScript with React 19, Next.js 15 App Router, Tailwind CSS, Framer Motion for animations, and Lucide React for icons, maintaining consistency with the existing Digiway design system.

## Tasks

- [x] 1. Remove "Collect Payments" menu and update navigation structure
  - [x] 1.1 Update menuData.ts to remove Collect Payments column
    - Remove all menu items under "Collect Payments" category (Payment Gateway, Payment Links, Payment Button, UPI Collections, QR Code, Cross-border Payments)
    - Remove "Explore Collect Payments" CTA link
    - Keep only "Make Payments" column with existing items
    - Update all payment item hrefs to use new route structure (/payments/[slug])
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

  - [x] 1.2 Update MegaMenu.tsx to display single column layout
    - Adjust container width from 680px (two columns) to 360px (single column)
    - Remove column border styling for single column display
    - Update flex layout to accommodate single column
    - _Requirements: 1.7, 1.8_

  - [ ]* 1.3 Write unit tests for updated menu structure
    - Test that MegaMenu renders only "Make Payments" items
    - Test that no "Collect Payments" items are rendered
    - Test that menu width is correctly adjusted for single column
    - _Requirements: 1.1, 1.2, 1.7, 1.8_

- [x] 2. Enhance navigation visual design and interactions
  - [x] 2.1 Add hover and active state styling to navigation items
    - Implement 200ms background color transition on hover
    - Add distinct visual indicator for active navigation item based on current route
    - Apply consistent spacing (12px vertical, 16px horizontal padding)
    - Use 13px font size with 500 weight for navigation labels
    - _Requirements: 3.1, 3.2, 3.5, 3.6, 15.14_

  - [x] 2.2 Implement smooth dropdown animations
    - Add fade-in and slide-down animation (200ms) for dropdown appearance
    - Add fade-out animation (150ms) for dropdown dismissal
    - Implement 150ms delay before closing menu on mouse exit
    - Apply 12px border radius and shadow elevation to dropdown panels
    - Display icons at 16px size with 2px stroke width
    - _Requirements: 3.3, 3.4, 3.7, 3.8, 3.9, 3.10_

  - [ ]* 2.3 Write unit tests for navigation animations and interactions
    - Test hover state applies within 200ms
    - Test dropdown opens with correct animation timing
    - Test dropdown closes after 150ms delay on mouse exit
    - Test active state highlights current route correctly
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.10_

- [x] 3. Improve responsive navigation and mobile experience
  - [x] 3.1 Enhance mobile menu animations and interactions
    - Implement slide-down animation (300ms) for mobile menu expansion
    - Add accordion animation (200ms) for category expansion in mobile view
    - Prevent body scroll when mobile menu is open
    - Increase touch target size to minimum 44px height
    - Use 14px font size for mobile menu items
    - Apply 12px vertical padding for mobile items
    - _Requirements: 4.3, 4.4, 4.5, 4.8, 18.2, 18.5, 18.6_

  - [x] 3.2 Implement mobile menu full-screen overlay and close behavior
    - Display full-screen overlay with white background when mobile menu opens
    - Close mobile menu when user taps outside menu area
    - Display Login and Sign Up buttons at bottom with full width
    - Limit mobile menu height to viewport height with internal scrolling
    - Maintain sticky header position when scrolling with menu closed
    - _Requirements: 18.1, 18.3, 18.4, 18.7, 18.8_

  - [ ]* 3.3 Write integration tests for mobile navigation
    - Test mobile menu expands on toggle button click
    - Test accordion panels expand on category tap
    - Test body scroll is prevented when menu is open
    - Test menu closes on outside tap
    - _Requirements: 4.3, 4.4, 4.8, 18.1, 18.2, 18.3_

- [ ] 4. Implement navigation accessibility features
  - [ ] 4.1 Add keyboard navigation support
    - Implement Tab key navigation moving focus to next menu item in logical order
    - Display visible focus state outline when menu item receives focus
    - Activate item or expand dropdown on Enter/Space key press
    - Close dropdown and return focus on Escape key press
    - Ensure focus order matches visual layout
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.8_

  - [ ] 4.2 Add ARIA attributes and semantic HTML
    - Add aria-expanded attributes to dropdown triggers
    - Add aria-label attributes for icon-only buttons (mobile menu toggle)
    - Use semantic nav, ul, and li elements for proper structure
    - _Requirements: 5.5, 5.6, 5.7_

  - [ ]* 4.3 Write accessibility tests using jest-axe
    - Test all interactive elements are keyboard accessible
    - Test ARIA attributes are present and correct
    - Test focus order matches visual layout
    - Verify WCAG 2.1 AA compliance
    - _Requirements: 5.1, 5.2, 5.5, 5.6, 5.7, 5.8_

- [~] 5. Checkpoint - Verify navigation improvements
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Create reusable page section components
  - [~] 6.1 Create PageHero component
    - Accept props for title, description, backgroundVariant, badge, and ctaButtons
    - Implement animated entrance with staggered fade-in effects (600ms duration)
    - Add background decorative elements matching Digiway's geometric style
    - Implement responsive typography (32px-52px heading based on viewport)
    - Support optional badge for status or category indicators
    - _Requirements: 17.1, 11.8, 13.2_

  - [~] 6.2 Create FeatureGrid component
    - Accept props for title, subtitle, features array, columns (2|3|4), and variant
    - Implement responsive grid (1 column mobile, 2-4 columns desktop)
    - Display icon with colored background circle
    - Add hover animations with subtle lift effect
    - Implement scroll-triggered entrance animations
    - _Requirements: 17.2, 13.3_

  - [~] 6.3 Create BenefitsSection component
    - Accept props for title, subtitle, benefits array, layout (list|grid), and backgroundVariant
    - Display benefits with checkmarks or icons
    - Support list or grid layout variants
    - Apply consistent spacing and typography
    - _Requirements: 17.3, 11.1, 11.2, 11.3_

  - [~] 6.4 Create TestimonialsSection component
    - Accept props for title, testimonials array, and variant (cards|carousel|masonry)
    - Display testimonials with quote, author, role, company, avatar, and rating
    - Implement card layout with consistent styling
    - _Requirements: 17.4, 11.4, 11.5_

  - [~] 6.5 Create ContentSection component
    - Accept props for heading, body, imagePosition, imageSrc, imageAlt, backgroundVariant, and ctaButton
    - Support left, right, or no image positioning
    - Implement responsive layout adjusting image position on mobile
    - Apply consistent section padding (64px vertical)
    - _Requirements: 17.6, 11.6, 11.7_

  - [~] 6.6 Create StepsSection component
    - Accept props for title, subtitle, steps array, and variant (numbered|icons|minimal)
    - Display numbered steps with title, description, and optional icon
    - Implement vertical step progression with connecting lines
    - _Requirements: 17.7_

  - [~] 6.7 Create FAQAccordion component
    - Accept props for title, FAQ items array, and variant
    - Implement expandable accordion with smooth height animations
    - Display one expanded item at a time
    - Add chevron icon indicating expand/collapse state
    - _Requirements: 17.8_

  - [~] 6.8 Create CTABanner component
    - Accept props for heading, description, primaryButton, secondaryButton, and backgroundVariant
    - Implement background variants (blue, emerald, gradient)
    - Display primary and optional secondary button
    - Apply consistent padding and responsive layout
    - _Requirements: 17.9, 11.1, 11.2_

  - [ ]* 6.9 Write unit tests for page section components
    - Test PageHero renders with all prop variations
    - Test FeatureGrid with different column configurations
    - Test BenefitsSection displays benefits correctly
    - Test TestimonialsSection displays testimonials
    - Test ContentSection with different image positions
    - Test StepsSection renders steps with icons
    - Test FAQAccordion expand/collapse behavior
    - Test CTABanner renders buttons correctly
    - _Requirements: 17.1, 17.2, 17.3, 17.4, 17.5, 17.6, 17.7, 17.8, 17.9_

- [ ] 7. Create payment pages
  - [~] 7.1 Create Bulk Payouts page at /payments/bulk-payouts
    - Implement page.tsx with PageHero, FeatureGrid, BenefitsSection, StepsSection, TestimonialsSection, FAQAccordion, and CTABanner
    - Add service-specific content about bulk payout processing, mass payment APIs, and instant disbursements
    - Include metadata with title "Bulk Payouts | Digiway" and SEO description
    - _Requirements: 6.1, 6.9, 6.10, 12.1, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.2_

  - [~] 7.2 Create Vendor Payments page at /payments/vendor-payments
    - Implement page.tsx with reusable section components
    - Add content about vendor payment automation, supplier payments, and payment workflows
    - Include metadata with title and SEO description
    - _Requirements: 6.2, 6.9, 6.10, 12.1, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.3_

  - [~] 7.3 Create Bill Payments page at /payments/bill-payments
    - Implement page.tsx with reusable section components
    - Add content about utility bill payments, recurring payments, and payment scheduling
    - Include metadata with title and SEO description
    - _Requirements: 6.3, 6.9, 6.10, 12.1, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.4_

  - [~] 7.4 Create Salary Disbursements page at /payments/salary-disbursements
    - Implement page.tsx with reusable section components
    - Add content about payroll processing, salary automation, and compliance features
    - Include metadata with title and SEO description
    - _Requirements: 6.4, 6.9, 6.10, 12.1, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.5_

  - [~] 7.5 Create Tax Payments page at /payments/tax-payments
    - Implement page.tsx with reusable section components
    - Add content about tax payment automation, GST payments, and compliance tracking
    - Include metadata with title and SEO description
    - _Requirements: 6.5, 6.9, 6.10, 12.1, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.6_

  - [~] 7.6 Create Invoicing page at /payments/invoicing
    - Implement page.tsx with reusable section components
    - Add content about invoice generation, payment collection, and invoice tracking
    - Include metadata with title and SEO description
    - _Requirements: 6.6, 6.9, 6.10, 12.1, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.7_

  - [~] 7.7 Create Rental Payments page at /payments/rental-payments
    - Implement page.tsx with reusable section components
    - Add content about rental payment collection, tenant management, and automated reminders
    - Include metadata with title and SEO description
    - _Requirements: 6.7, 6.9, 6.10, 12.1, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.8_

- [ ] 8. Create company pages
  - [~] 8.1 Create About Us page at /company/about
    - Implement page.tsx with company mission, vision, timeline, and team sections
    - Add content about Digiway's history, values, and leadership team
    - Include metadata with title "About Us | Digiway" and SEO description
    - _Requirements: 7.1, 7.5, 12.3, 12.4, 12.7, 14.1, 14.2, 14.3, 14.4, 15.9_

  - [~] 8.2 Create Careers page at /company/careers
    - Implement page.tsx with open positions, company culture, and benefits sections
    - Add content about working at Digiway, team values, and application process
    - Include metadata with title and SEO description
    - _Requirements: 7.2, 7.6, 12.3, 12.4, 12.7, 14.1, 14.2, 14.3, 14.4, 15.9_

  - [~] 8.3 Create Press page at /company/press
    - Implement page.tsx with press releases, media kit, and press contact sections
    - Add grid of press release cards with date, headline, and summary
    - Include metadata with title and SEO description
    - _Requirements: 7.3, 7.7, 12.3, 12.4, 12.7, 14.1, 14.2, 14.3, 14.4, 15.9_

  - [~] 8.4 Create Contact page at /company/contact
    - Implement page.tsx with contact form, office locations, and contact details
    - Create contact form with fields for name, email, company, and message
    - Add form validation with field-specific error messages
    - Display success message on valid form submission
    - Include metadata with title and SEO description
    - _Requirements: 7.4, 7.8, 7.9, 7.10, 12.3, 12.4, 14.1, 14.2, 14.3, 14.4, 15.9_

- [ ] 9. Create partnership pages
  - [~] 9.1 Create Banks partnership page at /partnerships/banks
    - Implement page.tsx with partnership benefits, requirements, and application process
    - Add testimonials or case studies from existing bank partners
    - Include CTA section with partner application form
    - Include metadata with title and SEO description
    - _Requirements: 8.1, 8.5, 8.6, 8.7, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.10_

  - [~] 9.2 Create Affiliates partnership page at /partnerships/affiliates
    - Implement page.tsx with affiliate program benefits, commission structure, and sign-up process
    - Add content about affiliate resources and support
    - Include CTA section with affiliate application form
    - Include metadata with title and SEO description
    - _Requirements: 8.2, 8.5, 8.6, 8.7, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.10_

  - [~] 9.3 Create Technology Partners page at /partnerships/technology
    - Implement page.tsx with technology integration benefits, API access, and partnership tiers
    - Add content about technical requirements and integration support
    - Include CTA section with technology partner inquiry form
    - Include metadata with title and SEO description
    - _Requirements: 8.3, 8.5, 8.6, 8.7, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.10_

  - [~] 9.4 Create Developer Community page at /partnerships/developers
    - Implement page.tsx with developer community benefits, resources, and events
    - Add content about open-source contributions and developer programs
    - Include CTA section with developer community sign-up
    - Include metadata with title and SEO description
    - _Requirements: 8.4, 8.5, 8.6, 8.7, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.10_

- [ ] 10. Create resource pages
  - [~] 10.1 Create Blog page at /resources/blog
    - Implement page.tsx with grid of blog post cards
    - Display blog posts with title, excerpt, publication date, and featured image
    - Add pagination or infinite scroll for blog post listing
    - Include metadata with title and SEO description
    - _Requirements: 9.1, 9.5, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.11_

  - [~] 10.2 Create Case Studies page at /resources/case-studies
    - Implement page.tsx with case study cards
    - Display case studies with customer name, industry, challenge, and results summary
    - Add filtering by industry or use case
    - Include metadata with title and SEO description
    - _Requirements: 9.2, 9.6, 12.3, 12.4, 12.5, 12.6, 14.1, 14.2, 14.3, 14.4, 15.11_

  - [~] 10.3 Create Webinars page at /resources/webinars
    - Implement page.tsx with upcoming and recorded webinars
    - Display webinars with date, duration, and registration or replay link
    - Add calendar integration for upcoming webinars
    - Include metadata with title and SEO description
    - _Requirements: 9.3, 9.7, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.11_

  - [~] 10.4 Create Help Center page at /resources/help
    - Implement page.tsx with searchable help articles
    - Organize help articles by category with expandable sections
    - Add search functionality for help articles
    - Include metadata with title and SEO description
    - _Requirements: 9.4, 9.8, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.11_

- [ ] 11. Create developer pages
  - [~] 11.1 Create Documentation page at /developers/documentation
    - Implement page.tsx with documentation sections and navigation sidebar
    - Display documentation with code examples and syntax highlighting
    - Add table of contents for easy navigation
    - Include metadata with title and SEO description
    - _Requirements: 10.1, 10.5, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.12_

  - [~] 11.2 Create API Reference page at /developers/api-reference
    - Implement page.tsx with API endpoints organized by category
    - Display endpoints with request and response schemas
    - Add interactive API explorer or code examples
    - Include metadata with title and SEO description
    - _Requirements: 10.2, 10.6, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.12_

  - [~] 11.3 Create SDKs page at /developers/sdks
    - Implement page.tsx with available SDKs for JavaScript, Python, PHP, Ruby, and Java
    - Display installation instructions and quick start guides for each SDK
    - Add code examples for common operations
    - Include metadata with title and SEO description
    - _Requirements: 10.3, 10.7, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.12_

  - [~] 11.4 Create Integration Guide page at /developers/integration
    - Implement page.tsx with step-by-step integration guides
    - Display integration steps with code snippets and explanations
    - Add troubleshooting section for common integration issues
    - Include metadata with title and SEO description
    - _Requirements: 10.4, 10.8, 12.3, 12.4, 12.5, 14.1, 14.2, 14.3, 14.4, 15.12_

- [~] 12. Checkpoint - Verify all pages render correctly
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 13. Update navigation links to point to new pages
  - [~] 13.1 Update Header.tsx navigation item hrefs
    - Update Company menu items to /company/about, /company/careers, /company/press, /company/contact
    - Update Resources menu items to /resources/blog, /resources/case-studies, /resources/webinars, /resources/help
    - Update Developers menu items to /developers/documentation, /developers/api-reference, /developers/sdks, /developers/integration
    - Verify all navigation links work without 404 errors
    - _Requirements: 15.9, 15.10, 15.11, 15.12, 15.13_

  - [~] 13.2 Update mobile navigation links
    - Update mobile menu accordion items to match desktop navigation hrefs
    - Update mobile mega menu (Payments) items to point to payment page routes
    - Test mobile navigation on smaller viewports
    - _Requirements: 15.9, 15.10, 15.11, 15.12, 15.13_

  - [ ]* 13.3 Write integration tests for navigation link routing
    - Test clicking navigation items navigates to correct pages
    - Test all 23 page routes render without errors
    - Test active state highlights current page in navigation
    - _Requirements: 15.13, 15.14_

- [ ] 14. Optimize page performance and SEO
  - [~] 14.1 Optimize images and implement lazy loading
    - Use Next.js Image component for all page images
    - Implement lazy loading for images below the fold
    - Optimize image formats and sizes for different viewports
    - Add descriptive alt text for all images
    - _Requirements: 13.4, 13.5, 14.6_

  - [~] 14.2 Implement entrance animations and loading states
    - Apply scroll-triggered fade-in animations to page sections
    - Implement loading skeletons for dynamic content
    - Ensure animations respect prefers-reduced-motion
    - _Requirements: 13.2, 13.3, 13.6_

  - [~] 14.3 Generate sitemap and verify metadata
    - Create sitemap.xml including all 23 page routes
    - Verify each page has unique title and meta description
    - Verify Open Graph and Twitter Card tags are present
    - Add canonical URLs to prevent duplicate content
    - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.7, 14.8_

  - [ ]* 14.4 Run Lighthouse performance audits
    - Test desktop performance score (target ≥90)
    - Test mobile performance score (target ≥80)
    - Verify First Contentful Paint < 1.5s
    - Verify Largest Contentful Paint < 2.5s
    - Verify Cumulative Layout Shift < 0.1
    - _Requirements: 13.1, 13.7_

- [ ] 15. Final integration and cleanup
  - [~] 15.1 Remove unused code and imports
    - Remove all unused imports related to Collect_Menu
    - Remove unused components or functions
    - Clean up commented-out code
    - _Requirements: 1.6, 16.9_

  - [~] 15.2 Verify code quality and consistency
    - Ensure all components follow TypeScript conventions
    - Verify Tailwind CSS classes follow existing patterns
    - Ensure file structure matches project conventions
    - Verify all components have proper prop type definitions
    - _Requirements: 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7, 16.8, 16.10, 17.10_

  - [ ]* 15.3 Run accessibility audits
    - Run jest-axe on all page components
    - Verify WCAG 2.1 AA compliance with Lighthouse
    - Test keyboard navigation manually
    - Test with screen reader (NVDA or VoiceOver)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8_

- [~] 16. Final checkpoint - Comprehensive verification
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- All page implementations use reusable section components to minimize code duplication
- Navigation improvements are prioritized before page creation to establish working links
- The implementation maintains consistency with existing Digiway design system (colors, typography, spacing)
- Performance optimization tasks ensure pages meet Lighthouse score targets
- Accessibility features are integrated throughout rather than being an afterthought

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3"] },
    { "id": 2, "tasks": ["2.1", "2.2", "2.3"] },
    { "id": 3, "tasks": ["3.1", "3.2", "3.3"] },
    { "id": 4, "tasks": ["4.1", "4.2", "4.3"] },
    { "id": 5, "tasks": ["6.1", "6.2", "6.3", "6.4"] },
    { "id": 6, "tasks": ["6.5", "6.6", "6.7", "6.8", "6.9"] },
    { "id": 7, "tasks": ["7.1", "7.2", "7.3", "7.4"] },
    { "id": 8, "tasks": ["7.5", "7.6", "7.7"] },
    { "id": 9, "tasks": ["8.1", "8.2", "8.3"] },
    { "id": 10, "tasks": ["8.4"] },
    { "id": 11, "tasks": ["9.1", "9.2", "9.3", "9.4"] },
    { "id": 12, "tasks": ["10.1", "10.2", "10.3", "10.4"] },
    { "id": 13, "tasks": ["11.1", "11.2", "11.3", "11.4"] },
    { "id": 14, "tasks": ["13.1", "13.2", "13.3"] },
    { "id": 15, "tasks": ["14.1", "14.2"] },
    { "id": 16, "tasks": ["14.3", "14.4"] },
    { "id": 17, "tasks": ["15.1", "15.2", "15.3"] }
  ]
}
```
