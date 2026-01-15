## 1. Product Overview
ARCHETYPE AI is an autonomous, elite branding agency in a single-page web app that transforms minimal user input—a brand name and context—into a complete, high-end brand strategy presentation. It simulates the multi-stage workflow of a world-class agency like Pentagram, making complex brand strategy accessible and instantaneous.

The product targets entrepreneurs, startups, and businesses seeking professional brand strategy without hiring expensive agencies, delivering a complete "Brand Book" presentation deck through AI-powered analysis and creative direction.

## 2. Core Features

### 2.1 User Roles
No user registration required. The application operates as a single-session tool accessible to all users without authentication.

### 2.2 Feature Module
The ARCHETYPE AI application consists of the following main pages:
1. **Brief Input Page**: Minimalist full-screen interface with brand name input and context/URL textarea, featuring "Initiate Analysis" button.
2. **Workflow Status Page**: Visual timeline showing four-phase agency process with real-time status updates and progress animation.
3. **Brand Book Presentation Page**: Interactive 16:9 slide deck viewer with navigation controls, download/export options, and source links display.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Brief Input Page | Brand Name Input | Large, stylized text input field for company/product name with Oswald font styling |
| Brief Input Page | Context Input | Large textarea for company description, mission, features, target audience, or website URL |
| Brief Input Page | Initiate Analysis Button | Prominent CTA button, disabled until both fields are filled, triggers 4-phase AI workflow |
| Workflow Status Page | Visual Timeline | Four-stage workflow display (Analyzing Needs, Market Research, Strategy Development, Creative Direction) with active stage highlighting |
| Workflow Status Page | Progress Animation | Animated progress bar connecting workflow stages with smooth transitions |
| Workflow Status Page | Status Text Label | Real-time text updates describing current AI activity using evocative agency language |
| Brand Book Presentation Page | Slide Viewer | Fixed 16:9 aspect ratio presentation viewer with smooth slide transitions |
| Brand Book Presentation Page | Navigation Controls | On-screen arrow buttons for slide navigation with current slide counter (e.g., "SLIDE 1 / 10") |
| Brand Book Presentation Page | Export Controls | Download MD button for Markdown file export, Export PDF button triggering browser print-to-PDF |
| Brand Book Presentation Page | Reset Function | Button to clear results and return to initial input screen |
| Brand Book Presentation Page | Source Links | Section displaying discovered web sources from market research phase with clickable links |

## 3. Core Process
User Flow: The user begins on the Brief Input Page where they enter a brand name and context/URL. Upon clicking "Initiate Analysis", the interface transitions to the Workflow Status Page showing the four-phase agency process. Each phase becomes active with visual feedback and status updates. After completion, the Brand Book Presentation Page displays the generated slides with full navigation and export capabilities.

```mermaid
graph TD
  A[Brief Input Page] --> B[Workflow Status Page]
  B --> C[Brand Book Presentation Page]
  C --> A[Reset to Brief Input]
```

## 4. User Interface Design

### 4.1 Design Style
- **Color Palette**: Strictly monochromatic - Background #050505, UI Panels #0a0a0a, Borders #1a1a1a and rgba(255,255,255,0.1), Text #e5e5e5, Primary Accent white, Destructive Accent muted red (#red-400)
- **Typography**: Oswald (display/headings, uppercase with tight tracking), DM Sans (body text and UI), Space Mono (technical details and status)
- **Button Style**: Minimalist with hover transitions, primary actions in white, destructive actions in muted red
- **Layout**: Spacious, grid-aligned with centered horizontal alignment and abundant negative space
- **Iconography**: lucide-react minimalist line-based icons for download, reset, external link functions
- **Animations**: Subtle fade-ins on load, smooth slide transitions, gentle hover effects, processing loader with smooth spin

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Brief Input Page | Input Form | Centered container with generous spacing, large input fields with subtle borders, prominent white CTA button |
| Workflow Status Page | Timeline Visualizer | Horizontal workflow stages with connecting progress bar, active stage scaling and highlighting, monospace status text |
| Brand Book Presentation Page | Presentation Viewer | Fixed 16:9 slide container with smooth transitions, bottom-aligned control bar with slide counter and export buttons |

### 4.3 Responsiveness
Desktop-first design approach with mobile-adaptive considerations. The application prioritizes the desktop experience for professional presentation viewing while maintaining usability on mobile devices.

### 4.4 3D Scene Guidance
Not applicable - this is a 2D web application focused on typography, layout, and presentation design.