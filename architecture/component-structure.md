# Component Structure

```mermaid
flowchart TD
    AppLayout[App Layout] --> Navbar[Navbar]
    AppLayout --> PageContent[Page Content]
    AppLayout --> Footer[Footer]

    PageContent --> Hero[Hero]
    PageContent --> Services[Services]
    PageContent --> CaseStudies[CaseStudies]
    PageContent --> Process[Process]
    PageContent --> TechStack[TechStack]
    PageContent --> Testimonials[Testimonials]
    PageContent --> BlogPreview[BlogPreview]
    PageContent --> ContactCTA[ContactCTA]

    Services --> ServiceCard[ServiceCard]
    CaseStudies --> CaseStudyCard[CaseStudyCard]
    Process --> ProcessStep[ProcessStep]
    TechStack --> TechStackGrid[TechStackGrid]
    BlogPreview --> BlogCard[BlogCard]
    ContactPage[Contact Page] --> ContactForm[ContactForm]

    SharedUI[Shared UI] --> Button[Button]
    SharedUI --> Card[Card]
    SharedUI --> Badge[Badge]
    SharedUI --> Section[Section]
    SharedUI --> Input[Input]
    SharedUI --> Textarea[Textarea]
    SharedUI --> Select[Select]
```

## Explanation

The root layout provides consistent navigation and footer across all pages. Page content varies by route — the homepage composes multiple section components, while dedicated pages like `/contact` use agency-specific components such as `ContactForm`.

Agency components consume data from `data/` files and render using shared UI primitives. This layered structure keeps pages thin, components reusable, and content easy to update.
