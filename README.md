# Cloud3O - Next-Gen Cloud Solutions

A professional, responsive website for Cloud3O, a cloud solutions provider specializing in GCP, AWS, and Azure services.

## Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Elements**: Clickable cloud platform sections, live chatbot
- **Contact Integration**: Direct email integration for form submissions
- **Multi-page Navigation**: Home, About, and Contact sections
- **Performance Optimized**: Minimal dependencies, fast loading

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Netlify

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

This project is configured for Netlify deployment:

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

The `netlify.toml` file is already configured with the necessary settings.

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── Services.tsx    # Services showcase
│   ├── CloudPlatforms.tsx # Cloud platforms section
│   ├── Architecture.tsx   # Architecture showcase
│   ├── Contact.tsx     # Contact information
│   ├── About.tsx       # About page
│   ├── Footer.tsx      # Site footer
│   └── ChatBot.tsx     # Interactive chatbot
├── App.tsx             # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## Contact Information

- **Support**: support@cloud3o.com
- **General Info**: info@cloud3o.com
- **Phone**: +1 (555) 123-CLOUD

## Features Overview

### Homepage
- Hero section with company introduction
- Services showcase
- Interactive cloud platforms section (GCP, AWS, Azure)
- Custom architecture showcase
- Contact information

### About Page
- Company mission and values
- What sets Cloud3O apart
- Call-to-action sections

### Interactive Chatbot
- Greeting message
- Contact form with validation
- Direct email integration
- Responsive design

### Contact Integration
- Direct mailto links
- Form submission to support@cloud3o.com
- Professional email templates

## Customization

### Colors
The site uses a blue-cyan gradient theme. To customize:
- Update Tailwind classes in components
- Modify gradient colors in the design system

### Content
- Update company information in components
- Modify contact emails in Contact.tsx and ChatBot.tsx
- Customize services and features in respective components

### Logo
- Replace the Cloud icon with your actual logo
- Update the logo in Header.tsx and Footer.tsx

## Performance

- Minimal bundle size with tree-shaking
- Optimized images and assets
- Lazy loading for better performance
- Modern build tools (Vite) for fast development

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Cloud3O. All rights reserved.