# Where's My Path? - Government Career Launchpad

A Next.js application that helps youth discover government career pathways through an interactive assessment tool.

## Features

- **Interactive Assessment**: Multi-step questionnaire that matches users with government career opportunities
- **Job Directory**: Browse state, city, and county job listings with search functionality
- **Student Assistant Guide**: Comprehensive resource for student worker positions
- **Programs Portal**: Information about nursing programs, grants, and certificates
- **AI-Generated Reports**: Personalized pathway reports (AI integration pending)
- **PDF Downloads**: Downloadable career pathway reports (PDF generation pending)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **State Management**: React hooks, Zustand
- **AI Integration**: Vercel AI SDK (pending OpenAI setup)
- **PDF Generation**: @react-pdf/renderer (pending implementation)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── assessment/        # Assessment questionnaire
│   ├── results/           # Assessment results page
│   ├── jobs/              # Job directory
│   ├── programs/          # Programs and grants
│   ├── student-assistant/ # Student assistant guide
│   └── about/             # About page
├── components/            # React components
│   ├── ui/               # Shadcn UI base components
│   ├── general/          # General layout components
│   ├── assessment/       # Assessment-specific components
│   ├── results/          # Results page components
│   └── directory/        # Job directory components
├── data/                 # Static JSON data
│   ├── jobs/            # Job listings (state, city, county)
│   ├── programs/        # Program information
│   └── assessment/      # Assessment questions
├── lib/                  # Utility functions and logic
│   ├── assessment/      # Assessment engine and types
│   └── utils.ts         # General utilities
└── public/              # Static assets
```

## Data Structure

Jobs, programs, and assessment questions are stored as JSON files in the `data/` directory. This makes it easy to update content without code changes.

## Environment Variables

For AI integration, you'll need to set up:

```env
OPENAI_API_KEY=your_api_key_here
```

## Features to Complete

- [ ] OpenAI API integration for personalized summaries
- [ ] PDF generation with @react-pdf/renderer
- [ ] Additional job listings
- [ ] Resume template downloads
- [ ] User account system (optional, with Clerk)

## License

Private project
