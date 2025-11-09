## V Films - Portfolio Website
A modern, responsive single-page web application built for V Films showcasing their film production, branding, and art curation services.

<img width="1675" height="929" alt="Screenshot 2025-11-09 at 2 59 41 PM" src="https://github.com/user-attachments/assets/eea5b826-4e72-4b3b-bd40-c9c88846b6ef" />

## 🌟 Project Overview
V Films is where stories find their voice and form. This portfolio website demonstrates the company's expertise in Films, Brands, and Art through an elegant and interactive user interface.

Live Demo: https://ez-intern-test.vercel.app/

## 🎯 Features:
✅ Fully Responsive Design - Optimized for mobile, tablet, and desktop <br/>
✅ Smooth Navigation - Sticky header with smooth scroll to sections <br/>
✅ Interactive Contact Form - Complete form validation with API integration <br/>
✅ Modern UI/UX - Beautiful animations, hover effects, and transitions <br/>
✅ Performance Optimized - Built with Next.js 14+ for optimal performance <br/>
✅ Accessible - Semantic HTML and proper ARIA labels

## 🛠️ Tech Stack:
Framework: Next.js 14+ (App Router) <br/>
Styling: Tailwind CSS <br/>
Font: Google Fonts (Halant, Island Moments, Instrument Sans) <br/>
Icons: Lucide React <br/>
Language: JavaScript (React) <br/>
Deployment: Vercel

## 📋 Prerequisites:
Before you begin, ensure you have the following installed: <br/>
1.Node.js (v18 or higher) <br/>
2.npm or yarn <br/>
3.Git

## 🚀 Getting Started:

Installation: <br/>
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
```bash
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
```

## 🎨 Sections:
1.Hero Section - Introduction to V Films with mandala design <br/>
2.Team Section - Stats and brand collaborations <br/>
3.Services Section - Film Production, Branding, and Art Curation <br/>
4.Contact Section - Interactive form with validation <br/>

## 📝 Form Validation:
The contact form includes comprehensive validation: <br/>
✅ All fields are required <br/>
✅ Email format validation <br/>
✅ Phone number must be exactly 10 digits <br/>
✅ Real-time error messages <br/>
✅ Success message on submission <br/>

## API Integration:
The form submits to: <br/>
```bash
POST https://vernanbackend.ezlab.in/api/contact-us/
```

Request Body:
```bash
json{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "Your message here"
}
```

Success Response (200):
```bash
{
  "message": "Contact request submitted and email sent successfully",
  "data" : {
    "id": 49,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "message": "Your message here",
    "created_at": "2025-10-10T05:27:59.371578Z",
    "updated_at": "2025-10-10T05:27:59.371598Z"
  }
}
```

## 📱 Responsive Breakpoints:
Mobile: 320px - 640px <br/>
Tablet: 640px - 1024px <br/>
Mini Desktop: 1024px - 1280px <br/>
Desktop: 1280px+

## 🎭 Design Credits:
Design Inspiration: https://www.figma.com/design/1EUuNvrVUVWuYkTG0OmpMj/EZ-Labs-Assignment?node-id=1-11946&t=X6q7sdACF2aZlaAs-0 <br/>
Fonts: Google Fonts <br/>
Icons: Lucide React

## 🌐 Browser Support:
Chrome (latest) <br/>
Firefox (latest) <br/>
Safari (latest) <br/>
Edge (latest)

## 🤝Contributing:
Contributions, issues, and feature requests are welcome!

## 📄 License:
This project is created as part of a technical assignment for V Films.

## 👨‍💻 Author:
Shreyash Painuly <br/>
GitHub: @ShreyashPainuly <br/>
Email: shreyashpainulyog@gmail.com

## 🙏 Acknowledgments:
EZ team for the opportunity <br/>
EZ Labs for the assignment brief <br/>
Next.js and Tailwind CSS communities
