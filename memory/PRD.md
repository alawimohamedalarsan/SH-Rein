# SH-REIN Cleaning Company Website - Product Requirements Document

## Original Problem Statement
Build a professional website for SH-REIN cleaning company in Germany (Schleswig-Holstein) that is:
- More professional than current Mobirise site
- Compliant with German legal requirements (Impressum, Datenschutz)
- SEO-optimized for easy discovery
- Integrated with Google Maps
- Convincing for customers
- Targets all Schleswig-Holstein region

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

### Non-Functional Requirements
- Professional, modern design
- Fast loading times
- Accessible navigation
- SEO-optimized structure
- Trust-building design elements

## What's Been Implemented (December 16, 2025)

### Frontend Structure
- **Homepage** (`/app/frontend/src/pages/Home.jsx`)
  - Hero section with compelling CTA
  - Service overview cards (5 services)
  - Trust indicators and features
  - Service areas display (7 cities in Schleswig-Holstein)
  - Special offer section (30% discount for new customers)
  - Contact information with Google Maps
  
- **Services Page** (`/app/frontend/src/pages/Leistungen.jsx`)
  - Detailed service descriptions with images
  - Special cleaning methods section
  - "Why Choose Us" benefits
  - CTA section

- **Contact Page** (`/app/frontend/src/pages/Kontakt.jsx`)
  - Contact form (Name, Email, Phone, Subject, Message)
  - Contact cards (Phone, Email, Address)
  - Google Maps integration
  - Form validation with toast notifications

- **Legal Pages**
  - Impressum page (§5 TMG compliant)
  - Datenschutz page (DSGVO compliant)

### Components
- **Header** (`/app/frontend/src/components/Header.jsx`)
  - Sticky navigation
  - Mobile responsive menu
  - Call-to-action button
  
- **Footer** (`/app/frontend/src/components/Footer.jsx`)
  - Company info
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

3. **Implement Booking System**
   - Calendar integration
   - Service selection
   - Price estimation
   - Booking confirmation emails

4. **SEO Optimization**
   - Meta tags for all pages
   - Structured data (Schema.org)
   - Sitemap.xml
   - robots.txt
   - Google Search Console integration
   - Local business SEO optimization

5. **Domain Setup**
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
