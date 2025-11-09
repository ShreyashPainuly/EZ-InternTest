<img width="1675" height="929" alt="Screenshot 2025-11-09 at 2 59 41 PM" src="https://github.com/user-attachments/assets/eea5b826-4e72-4b3b-bd40-c9c88846b6ef" />This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## V Films - Portfolio Website
A modern, responsive single-page web application built for V Films showcasing their film production, branding, and art curation services.

## 🌟 Project Overview
V Films is where stories find their voice and form. This portfolio website demonstrates the company's expertise in Films, Brands, and Art through an elegant and interactive user interface.

Live Demo: https://ez-intern-test.vercel.app/

## 🎯 Features:
✅ Fully Responsive Design - Optimized for mobile, tablet, and desktop
✅ Smooth Navigation - Sticky header with smooth scroll to sections
✅ Interactive Contact Form - Complete form validation with API integration
✅ Modern UI/UX - Beautiful animations, hover effects, and transitions
✅ Performance Optimized - Built with Next.js 14+ for optimal performance
✅ Accessible - Semantic HTML and proper ARIA labels

## 🛠️ Tech Stack
Framework: Next.js 14+ (App Router)
Styling: Tailwind CSS
Font: Google Fonts (Halant, Island Moments, Instrument Sans)
Icons: Lucide React
Language: JavaScript (React)
Deployment: Vercel

## 📋 Prerequisites
Before you begin, ensure you have the following installed:
Node.js (v18 or higher)
npm or yarn
Git

## 🚀 Getting Started:

Installation:
1.Clone the repository:
```bash
git clone https://github.com/yourusername/EZ-InternTest.git
cd EZ-InternTest
```

2.Install dependencies:
```bash
npm install
# or
yarn install
```

3.Run the development server:
```bash
npm run dev
# or
yarn dev
```

4.Open http://localhost:3000 in your browser to see the result.

## 📁 Project Structure:
EZ-InternTest/
├── app/
│   ├── page.js           # Main homepage component
│   ├── layout.js         # Root layout
│   └── globals.css       # Global styles
├── public/
│   ├── VFilms.png        # Logo
│   ├── BG.png            # Background pattern
│   ├── HeroMandala.png   # Hero section mandala
│   ├── Projects.png      # Stats: 85+ Projects
│   ├── HappyClients.png  # Stats: 50+ Happy Clients
│   ├── Experts.png       # Stats: 10+ Experts
│   ├── Semicircle.png    # Brand logos section
│   ├── Mountain.png      # Mountain illustration
│   ├── FilmProduction.png
│   ├── Branding.png
│   ├── ArtCuration.png
│   ├── Group.svg         # Team icons
│   ├── Top.png           # Decorative element
│   ├── Bottom.png        # Decorative element
│   ├── Menu.png          # Mobile menu icon
│   ├── slashLine.svg     # Divider line
│   └── MandalaBorder.svg # Border decoration
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md

## 🎨 Sections:
1.Hero Section - Introduction to V Films with mandala design
2.Team Section - Stats and brand collaborations
3.Services Section - Film Production, Branding, and Art Curation
4.Contact Section - Interactive form with validation

## 📝 Form Validation:
The contact form includes comprehensive validation:
✅ All fields are required
✅ Email format validation
✅ Phone number must be exactly 10 digits
✅ Real-time error messages
✅ Success message on submission

## API Integration:
The form submits to:
POST https://vernanbackend.ezlab.in/api/contact-us/

Request Body:
json{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "Your message here"
}

Success Response (200):
json{
  "id": 49,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "Your message here",
  "created_at": "2025-10-10T05:27:59.371578Z",
  "updated_at": "2025-10-10T05:27:59.371598Z"
}

## 📱 Responsive Breakpoints:
Mobile: 320px - 640px
Tablet: 640px - 1024px
Mini Desktop: 1024px - 1280px
Desktop: 1280px+

## 🎭 Design Credits:
Design Inspiration: https://www.figma.com/design/1EUuNvrVUVWuYkTG0OmpMj/EZ-Labs-Assignment?node-id=1-11946&t=X6q7sdACF2aZlaAs-0
Fonts: Google Fonts
Icons: Lucide React

## 🌐 Browser Support:
Chrome (latest)
Firefox (latest)
Safari (latest)
Edge (latest)

## 🤝Contributing:
Contributions, issues, and feature requests are welcome!

## 📄 License:
This project is created as part of a technical assignment for V Films.

## 👨‍💻 Author:
Shreyash Painuly
GitHub: @ShreyashPainuly
Email: shreyashpainulyog@gmail.com

## 🙏 Acknowledgments:
V Films team for the opportunity
EZ Labs for the assignment brief
Next.js and Tailwind CSS communities
