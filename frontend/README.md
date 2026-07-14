# Mutual NDA Generator

A web application to create professional Mutual Non-Disclosure Agreements using the Common Paper standard template.

## Features

- ✅ User-friendly form for entering party details and agreement terms
- ✅ Real-time preview of the filled NDA document
- ✅ Generate and download PDF with one click
- ✅ Mobile responsive design
- ✅ Form validation with helpful error messages
- ✅ Based on Common Paper Mutual NDA v1.0 (CC BY 4.0)

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **jsPDF** - PDF generation

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm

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

## Usage

1. Fill out the form with details for both parties
2. Enter the purpose, dates, terms, and jurisdiction information
3. See a live preview of your NDA on the right side
4. Click "Download PDF" to generate and download your document

## Form Fields

### Party Details (for both parties)
- **Name** - Full legal name
- **Title** - Job title (e.g., CEO, CTO)
- **Company** - Company name
- **Email** - Contact email
- **Address** - Full mailing address

### Agreement Details
- **Purpose** - Description of why you're sharing confidential information
- **Effective Date** - When the agreement starts
- **MNDA Term** - Duration of the agreement (1-5 years or continuous)
- **Term of Confidentiality** - How long information must remain confidential (1-5 years or perpetual)
- **Governing Law** - Which state's laws apply
- **Jurisdiction** - Which courts have jurisdiction

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page with form and preview
│   └── globals.css          # Global styles
├── components/
│   ├── nda-form.tsx         # Form component
│   ├── nda-preview.tsx      # Preview component
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── nda-template.ts      # Template filling logic
│   ├── pdf-generator.ts     # PDF generation
│   ├── validation.ts        # Zod schemas
│   └── utils.ts             # Utilities
├── types/
│   └── nda.ts               # TypeScript types
└── package.json
```

## Building for Production

```bash
npm run build
npm start
```

## License

This application is open source. The NDA template is from [Common Paper](https://commonpaper.com/standards/mutual-nda/1.0/) and is free to use under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Credits

- Template: Common Paper Mutual NDA v1.0
- UI Components: shadcn/ui
- PDF Generation: jsPDF
