# System Overview

```mermaid
flowchart TD
    Visitor[Visitor] --> Website[VectorForge Studio Website]
    Website --> Home[Home Page]
    Website --> Services[Services Page]
    Website --> CaseStudies[Case Studies Page]
    Website --> About[About Page]
    Website --> Blog[Blog Page]
    Website --> Contact[Contact Page]

    Home --> Hero[Hero]
    Home --> HomeServices[Services Section]
    Home --> HomeCaseStudies[Case Studies Section]
    Home --> Process[Process Section]
    Home --> TechStack[Tech Stack Section]
    Home --> Testimonials[Testimonials Section]
    Home --> CTA[Contact CTA]

    Contact --> LeadForm[Lead Form]
    LeadForm --> FutureCRM[Future CRM Integration]
    LeadForm --> FutureEmail[Future Email Notification]
```

## Explanation

Visitors arrive at the VectorForge Studio website and navigate through dedicated pages for services, case studies, about, blog, and contact. The homepage consolidates key sections — hero, services, case studies, process, tech stack, testimonials, and a contact CTA — into a single conversion-focused experience.

The contact page captures project inquiries through a structured lead form. In a production deployment, this form would connect to a CRM and email notification system for follow-up and lead management.
