# Florix Technologies Website — Technology Stack Documentation

**Document Type:** Technical Architecture & Technology Stack  
**Project:** Florix Technologies Corporate Website  
**Version:** 1.0  
**Status:** Recommended Stack  

---

## 1. Purpose

This document defines the recommended technology stack for the Florix Technologies corporate website.

The stack is designed to support the existing Florix website architecture, including the company website, business divisions, technology practices, services, solutions, industry pages, resources, blog, contact, and consultation flows.

The architecture is intended to remain scalable as Florix expands into additional digital capabilities.

---

## 2. Technology Stack Overview

| Layer | Technology | Purpose |
|---|---|---|
| Frontend Framework | Next.js | Website framework, routing, rendering and application structure |
| Programming Language | TypeScript | Type-safe application development |
| UI Library | React | Reusable component architecture |
| Styling | Tailwind CSS | Responsive styling and design-system implementation |
| UI Components | shadcn/ui | Accessible reusable interface components |
| Animation | Framer Motion | Controlled UI transitions and interactions |
| Icons | Lucide React | Consistent icon system |
| Content | MDX | Structured website content |
| CMS | Sanity — optional | Content management for future editorial workflows |
| Forms | React Hook Form | Form state and submission handling |
| Validation | Zod | Client/server input validation |
| Email | Resend | Contact and consultation email delivery |
| Database | PostgreSQL — future | Leads, enquiries and application data |
| ORM | Prisma — future | Database access layer |
| Analytics | Google Analytics | Website analytics |
| SEO | Google Search Console | Search visibility and monitoring |
| Version Control | GitHub | Source control and collaboration |
| Deployment | Vercel | Hosting, deployment and CDN |

---

## 3. Core Application Stack

### 3.1 Next.js

Next.js is the recommended primary framework.

Responsibilities:

- Application routing
- Page rendering
- Static generation
- Server-side rendering where required
- Dynamic routes
- Metadata and SEO
- Server-side functionality
- API/server actions where required
- Image optimization
- Sitemap and robots generation

Recommended routing model:

```text
/app
  /page.tsx
  /about
  /expertise
  /industries
  /technology-practices
  /solutions
  /services
  /florix-connect
  /resources
  /blog
  /contact
  /consultation
```

---

### 3.2 TypeScript

TypeScript should be used throughout the application.

Benefits:

- Type safety
- Better maintainability
- Safer component development
- Stronger content models
- Easier refactoring
- Better developer tooling

---

### 3.3 React

React provides the component architecture for the website.

Components should be reusable rather than creating separate implementations for every page.

Example component groups:

```text
components/
├── layout/
├── navigation/
├── hero/
├── sections/
├── cards/
├── forms/
├── blog/
├── seo/
└── ui/
```

---

## 4. UI & Design System

### 4.1 Tailwind CSS

Tailwind CSS should be used as the primary styling system.

Centralize:

- Typography
- Colors
- Spacing
- Border radius
- Shadows
- Breakpoints
- Container widths
- Responsive behavior

Avoid creating large amounts of page-specific CSS.

---

### 4.2 shadcn/ui

shadcn/ui should provide the foundation for reusable interface components.

Recommended components include:

- Buttons
- Cards
- Accordions
- Dropdown menus
- Dialogs
- Tabs
- Forms
- Navigation menus
- Mobile navigation
- FAQ components
- Select fields

The components should be customized to match Florix's visual identity rather than using default styling without modification.

---

### 4.3 Framer Motion

Framer Motion should be used for restrained interface animation.

Recommended use cases:

- Hero entrance animations
- Section reveal animations
- Card interactions
- Hover states
- Navigation transitions
- FAQ expansion
- CTA transitions

Animation should support usability and visual polish without negatively affecting performance.

---

### 4.4 Lucide React

Lucide React should be used for interface icons.

Benefits:

- Consistent visual language
- Lightweight implementation
- Reusable icon components
- Easy customization

---

## 5. Content Architecture

### 5.1 MDX

MDX is recommended for the initial content architecture.

Primary content areas:

```text
/content
├── services/
├── solutions/
├── industries/
├── practices/
├── blog/
└── resources/
```

Example:

```text
content/
├── services/
│   ├── managed-it.mdx
│   ├── cloud-solutions.mdx
│   ├── microsoft-365.mdx
│   └── network-infrastructure.mdx
│
├── solutions/
│   ├── startup-launch.mdx
│   ├── smart-office.mdx
│   ├── business-growth.mdx
│   └── digital-transformation.mdx
│
└── industries/
    ├── healthcare.mdx
    ├── education.mdx
    ├── manufacturing.mdx
    └── retail.mdx
```

MDX is recommended for the initial launch because it keeps content version-controlled, performant and easy to maintain alongside the website codebase.

---

## 6. Dynamic Content Routing

The website should use reusable dynamic routes wherever content follows a common structure.

Recommended patterns:

```text
/services/[service]
/solutions/[solution]
/industries/[industry]
/technology-practices/[practice]
/blog/[slug]
/resources/[slug]
```

This prevents unnecessary duplication and allows new services, solutions and industry pages to be added using the same page templates.

---

## 7. CMS Strategy

### Phase 1 — MDX

Use MDX for the initial website.

Recommended when:

- Developers manage content
- Content changes are controlled
- Version control is important
- A separate editorial interface is not yet required

### Phase 2 — Sanity

Introduce Sanity when non-technical users need to manage website content.

Potential CMS-managed content:

- Blog posts
- Case studies
- Resources
- FAQs
- Testimonials
- Industry content
- Service content
- Solution content

The CMS should be introduced only when the operational requirement exists.

---

## 8. Lead Generation & Forms

Lead-generation forms are a core website capability.

### Recommended stack

```text
React Hook Form
       ↓
Zod Validation
       ↓
Next.js Server Action / API
       ↓
Resend
       ↓
Florix Email
```

Primary forms:

```text
Contact Form
Consultation Form
General Enquiry Form
```

The consultation flow can collect:

```text
Industry
Service / Solution
Project Details
Contact Information
Submission
```

---

## 9. Email

### Resend

Resend is recommended for transactional website email.

Potential use cases:

- Contact form notifications
- Consultation notifications
- Enquiry confirmations
- Internal lead notifications
- Future automated transactional emails

Email sending should occur server-side rather than exposing credentials in the browser.

---

## 10. Database Strategy

### Initial Version

A database is not mandatory if the first release only requires:

- Static website content
- MDX content
- Contact forms
- Consultation forms
- Email notifications

### Future Version

Use:

```text
PostgreSQL
     ↓
Prisma
     ↓
Next.js
```

Potential database entities:

```text
users
leads
consultations
projects
services
solutions
industries
blog_posts
resources
contact_messages
```

A database should be introduced when Florix requires application-level data management.

---

## 11. SEO Architecture

SEO should be implemented at the application level.

Required capabilities:

```text
Dynamic Metadata
Open Graph
Social Sharing Metadata
Canonical URLs
XML Sitemap
Robots.txt
Breadcrumbs
Structured Data
```

Recommended structured data where applicable:

```text
Organization
Service
Article
FAQ
BreadcrumbList
LocalBusiness
```

Each important service, solution and industry page should have dedicated:

- Page title
- Meta description
- Canonical URL
- Open Graph metadata
- Structured data where appropriate

---

## 12. Analytics

### Google Analytics

Use Google Analytics for:

- Traffic measurement
- Page performance
- User journeys
- Conversion tracking
- CTA interaction tracking
- Consultation funnel analysis

### Google Search Console

Use Search Console for:

- Search visibility
- Indexing status
- Search queries
- Technical SEO monitoring
- Sitemap submission

---

## 13. Deployment Architecture

Recommended production flow:

```text
Developer
    ↓
GitHub
    ↓
CI / Build
    ↓
Vercel
    ↓
Next.js
    ↓
CDN / Edge
    ↓
Florix Website
```

### GitHub

Responsibilities:

- Source control
- Branch management
- Pull requests
- Code review
- Deployment integration

### Vercel

Responsibilities:

- Production hosting
- Preview deployments
- CDN
- HTTPS
- Next.js deployment
- Environment configuration

---

## 14. Environment Variables

Sensitive configuration must be stored in environment variables.

Example:

```text
NEXT_PUBLIC_SITE_URL=
RESEND_API_KEY=
DATABASE_URL=
SANITY_PROJECT_ID=
SANITY_DATASET=
SANITY_API_VERSION=
NEXT_PUBLIC_GA_ID=
```

Never commit secrets or API keys to the repository.

---

## 15. Recommended Project Structure

```text
florix-website/
│
├── app/
│   ├── page.tsx
│   ├── about/
│   ├── expertise/
│   ├── industries/
│   ├── technology-practices/
│   ├── solutions/
│   ├── services/
│   ├── florix-connect/
│   ├── resources/
│   ├── blog/
│   ├── contact/
│   └── consultation/
│
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── hero/
│   ├── sections/
│   ├── cards/
│   ├── forms/
│   ├── blog/
│   ├── seo/
│   └── ui/
│
├── content/
│   ├── services/
│   ├── solutions/
│   ├── industries/
│   ├── practices/
│   ├── blog/
│   └── resources/
│
├── lib/
│   ├── content.ts
│   ├── seo.ts
│   ├── validation.ts
│   ├── email.ts
│   └── utils.ts
│
├── public/
│   ├── images/
│   ├── logos/
│   ├── icons/
│   └── documents/
│
├── styles/
├── types/
│
├── middleware.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 16. Architecture Principles

### 16.1 Reusability

Build common components once and reuse them across services, solutions and industries.

### 16.2 Performance

Prefer static generation and server rendering where appropriate.

Avoid unnecessary client-side JavaScript.

### 16.3 SEO First

Every indexable page should have deliberate metadata, semantic HTML and internal linking.

### 16.4 Content Driven

Pages should be generated from structured content rather than duplicated hard-coded layouts.

### 16.5 Scalable

The architecture should support future additions without requiring a complete rebuild.

### 16.6 Security

- Validate all submitted data
- Keep secrets server-side
- Use HTTPS
- Sanitize external input
- Apply appropriate security headers
- Avoid exposing private APIs

---

## 17. Development Phases

### Phase 1 — Website Foundation

```text
Next.js
TypeScript
React
Tailwind CSS
shadcn/ui
Lucide
Framer Motion
```

### Phase 2 — Content

```text
MDX
Services
Solutions
Industries
Technology Practices
Resources
Blog
```

### Phase 3 — Conversion

```text
React Hook Form
Zod
Consultation Flow
Contact Flow
Resend
```

### Phase 4 — SEO & Analytics

```text
Metadata
Structured Data
Sitemap
Robots
Google Analytics
Search Console
```

### Phase 5 — Production

```text
GitHub
Vercel
Domain
HTTPS
Production Monitoring
```

### Phase 6 — Future Platform Capabilities

```text
Sanity
PostgreSQL
Prisma
CRM
Admin Dashboard
Authentication
Client Portal
```

---

## 18. Final Recommended Stack

### Production v1

```text
Frontend
Next.js + React + TypeScript

Styling
Tailwind CSS

UI
shadcn/ui + Lucide React

Animation
Framer Motion

Content
MDX

Forms
React Hook Form + Zod

Email
Resend

Analytics
Google Analytics + Search Console

Version Control
GitHub

Hosting
Vercel
```

### Future Stack

```text
CMS
Sanity

Database
PostgreSQL

ORM
Prisma

Application Layer
Next.js

Future Platform
CRM + Admin Dashboard + Client Portal
```

---

## 19. Technology Decision

**Recommended baseline:**

> **Next.js + TypeScript + React + Tailwind CSS + shadcn/ui + MDX + React Hook Form + Zod + Resend + GitHub + Vercel**

This provides Florix with a modern, maintainable and scalable foundation while avoiding unnecessary backend complexity during the initial website launch.

The technology stack should evolve only when the website's operational requirements justify additional infrastructure.
