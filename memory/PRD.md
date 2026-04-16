# SH-REIN Cleaning Company Website - Product Requirements Document

## Original Problem Statement
Build a professional website for SH-REIN cleaning company in Germany (Schleswig-Holstein) that is:
- More professional than current Mobirise site
- Compliant with German legal requirements (Impressum, Datenschutz)
- SEO-optimized for easy discovery
- Integrated with Google Maps
- Convincing for customers
- Targets all Schleswig-Holstein region
- Show company logo and explain SH-REIN means Schleswig-Holstein Reinigung
- Highlight flexible pricing: customers can set their own price or match previous provider's pricing

## User Personas
1. **Hotel Owners** - Need reliable cleaning services for guest room turnovers
2. **Vacation Home Owners** - Require cleaning between guest bookings
3. **Business Managers** - Looking for office cleaning services
4. **School Administrators** - Need safe, eco-friendly cleaning for educational facilities
5. **Homeowners** - Seeking professional home cleaning and handyman services

## Core Requirements

### Functional Requirements
- Multi-page website with navigation
- Contact form with validation
- Google Maps integration
- Mobile responsive design
- German language content
- Legal compliance pages (Impressum, Datenschutz)
- Flexible pricing section explaining customer-set pricing

### Non-Functional Requirements
- Professional, modern design
- Fast loading times
- Accessible navigation
- SEO-optimized structure
- Trust-building design elements

## What's Been Implemented (December 16, 2025 - Final Update)

### Latest Updates - Real Logo & Extended Services

**Logo Implementation:**
- ✅ Real company logo uploaded and integrated throughout the website
- Logo appears in header (responsive, hover effect)
- Logo appears in footer
- Professional cleaning tools icon design with SH-REIN branding

**New Services Added:**
1. **Winterdienst (Winter Service)** ❄️
   - Snow removal from walkways and parking lots
   - Ice removal/gritting service
   - 24/7 availability during winter
   - Roof de-icing when needed
   - Fast response times
   - Documentation for traffic safety compliance

2. **Reparaturen & Instandhaltung (Repairs & Maintenance)** 🔧
   - Small electrical repairs
   - Plumbing maintenance
   - Door and lock repairs
   - Assembly work of all kinds
   - Furniture assembly and repair
   - Quick problem-solving

3. **Malerarbeiten (Painting Services)** 🎨
   - Interior and exterior painting
   - Wallpapering
   - Renovation painting
   - Facade painting
   - Color consultation included
   - Clean and tidy execution

**Total Services Now: 8 comprehensive services**
- Hotels
- Vacation Homes & Apartments  
- Office Cleaning
- Schools & Kindergartens
- ✨ NEW: Winter Service
- ✨ NEW: Repairs & Maintenance
- ✨ NEW: Painting Services
- Handyman & Garden Service

### New Features Added
1. **Flexible Pricing Section** (Homepage)
   - "Sie bestimmen den Preis!" (You determine the price!)
   - 3-step process explanation
   - Customer promise box highlighting budget flexibility
   - Message: "Tell us what you paid before or your fair price"

2. **Enhanced Contact Form** (Kontakt Page)
   - Updated placeholder text to encourage customers to share their budget
   - Helpful tip below message field about flexible pricing
   - Flexible Pricing card replacing generic consultation card

### Frontend Structure
- **Homepage** (`/app/frontend/src/pages/Home.jsx`)
  - Hero section with SH-REIN explanation
  - NEW: Flexible Pricing section with 3-step process
  - Service overview cards (5 services) with better images
  - Trust indicators and features
  - Service areas display (7 cities in Schleswig-Holstein)
  - Special offer section (30% discount for new customers)
  - Contact information with Google Maps
  
- **Services Page** (`/app/frontend/src/pages/Leistungen.jsx`)
  - Updated with better professional images
  - Detailed service descriptions
  - Special cleaning methods section
  - "Why Choose Us" benefits
  - CTA section

- **Contact Page** (`/app/frontend/src/pages/Kontakt.jsx`)
  - Contact form with budget-friendly messaging
  - Flexible Pricing card highlighting customer-set pricing
  - Google Maps integration
  - Form validation with toast notifications

- **Legal Pages**
  - Impressum page (§5 TMG compliant)
  - Datenschutz page (DSGVO compliant)

### Components
- **Header** (`/app/frontend/src/components/Header.jsx`)
  - Updated logo with SH branding and teal indicator dot
  - Shows "Schleswig-Holstein Reinigung" subtitle
  - Sticky navigation
  - Mobile responsive menu
  - Call-to-action button
  
- **Footer** (`/app/frontend/src/components/Footer.jsx`)
  - Updated logo matching header
  - Company info with brand clarification
  - Quick links
  - Services list
  - Contact details
  - Social media placeholders

### Styling
- Inter font family for professional look
- Blue/Teal color scheme (trust & cleanliness)
- Smooth transitions and hover effects
- Custom scrollbar styling
- Professional gradients (not overdone)
- Enhanced logo with gradient and indicator dot

### Unique Selling Proposition
**"Sie bestimmen den Preis!"** - Revolutionary pricing model where:
- Customers can set their own budget
- Match previous cleaning service prices
- No pressure, flexible pricing
- Same quality, customer's price

### Services Offered
1. Hotels - Room and facility cleaning
2. Vacation Homes & Apartments - Turnover cleaning
3. Office Cleaning - Regular commercial cleaning
4. Schools & Kindergartens - Safe, eco-friendly cleaning
5. Handyman & Garden Services - Maintenance and repairs

### Special Features
- Steam cleaning (Dampfreinigung)
- Deep cleaning (Grundreinigung)
- Bio cleaning with ecological products
- Construction cleaning (Baureinigung)

### Contact Information
- Phone: +49 155 63277974
- Email: sh-rein@mail.de
- Address: Weddingstedter Str. 46, 25746 Heide
- Service Areas: Heide, Büsum, Tönning, Sankt Peter-Ording, Wesselburen, Meldorf, Friedrichstadt

## Prioritized Backlog

### P0 - Critical (Not Yet Implemented)
- Backend API for contact form submission
- Email notification system for new inquiries
- Database storage for customer inquiries

### P1 - Important
- Customer testimonials/reviews section (Kundenbewertungen)
- Online booking system for appointments
- Service pricing calculator
- Image gallery for completed projects
- FAQ section
- Actual company logo file/image (currently using text-based logo)

### P2 - Nice to Have
- Multi-language support (German/English)
- Blog for cleaning tips and company news
- Customer portal for recurring service management
- Integration with booking calendar systems
- Live chat support
- WhatsApp Business API integration
- Newsletter subscription

## Next Tasks

1. **Build Backend API**
   - Contact form endpoint
   - Email notification service
   - Database models for inquiries
   - Admin panel for managing inquiries

2. **Add Customer Reviews Section**
   - Review cards on homepage
   - Star rating display
   - Customer photos/names (with permission)

3. **Upload Real Company Logo**
   - Replace text-based logo with actual company logo image
   - Ensure logo appears in header, footer, and favicon

4. **Implement Booking System**
   - Calendar integration
   - Service selection
   - Price estimation
   - Booking confirmation emails

5. **SEO Optimization**
   - Meta tags for all pages
   - Structured data (Schema.org)
   - Sitemap.xml
   - robots.txt
   - Google Search Console integration
   - Local business SEO optimization

6. **Domain Setup**
   - Purchase .de domain (sh-rein.de)
   - SSL certificate setup
   - DNS configuration
   - Email hosting setup

## Technical Stack
- Frontend: React with React Router
- UI Components: Shadcn/UI with Tailwind CSS
- Backend: FastAPI (Python) - to be implemented
- Database: MongoDB - to be implemented
- Deployment: Emergent platform

## Success Metrics (To Track)
- Contact form submissions per week
- Phone call conversions
- Time spent on site
- Page views per session
- Bounce rate
- Mobile vs desktop traffic
- Geographic distribution of visitors
- Customer-set price conversion rate
