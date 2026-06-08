# 🎯 DevEvent - Developer Event Management Platform

> **The Hub for Every Dev Event You Can't Miss**

A modern, full-stack event management platform built with Next.js 16, designed specifically for developer events and tech meetups. Features real-time booking, analytics tracking, and intelligent event recommendations.

## 📸 Screenshots

### Home Page
![Home Page](./public/readme/home-page.png)

### Event Details & Booking
![Event Details Page](./public/readme/event-details-page.png)

## ✨ Features

- **🎪 Event Discovery** — Browse and explore developer events with rich details
- **📅 Event Management** — Create, edit, and manage events with comprehensive information
- **🎫 Smart Booking System** — Real-time event booking with email notifications
- **🔍 Similar Events** — AI-powered recommendations based on event tags
- **📊 Analytics Integration** — PostHog analytics for tracking user engagement
- **⚡ Performance Optimized** — Component caching and React Compiler integration
- **📱 Responsive Design** — Mobile-first design with Tailwind CSS
- **🖼️ Image Management** — Cloudinary integration for optimized image handling

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** — React framework with App Router
- **React 19** — Latest React with concurrent features
- **TypeScript** — Type-safe development
- **Tailwind CSS 4** — Utility-first CSS framework
- **Lucide React** — Beautiful icon library

### Backend & Database
- **MongoDB** — NoSQL database with Mongoose ODM
- **Cloudinary** — Image storage and optimization
- **PostHog** — Product analytics and user tracking

### Performance & Developer Experience
- **React Compiler** — Automatic optimization
- **Component Caching** — Next.js caching strategies
- **ESLint** — Code linting and formatting
- **Babel Plugin React Compiler** — Enhanced React optimizations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- MongoDB database
- Cloudinary account
- PostHog account (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/amaan-ur-raheman/dev-event.git
   cd dev-event
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   MONGODB_URI=your_mongodb_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   NEXT_PUBLIC_POSTHOG_KEY=your_posthog_key
   NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
dev-event/
├── app/
│   ├── api/
│   │   └── events/
│   │       ├── [slug]/              # Dynamic event API endpoint
│   │       └── route.ts             # Events list API route
│   ├── event-builder/
│   │   └── page.tsx                 # Event creation/management page
│   ├── events/
│   │   └── [slug]/
│   │       └── page.tsx             # Event detail & booking page
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Home page (event discovery)
│   └── globals.css                  # Global styles & Tailwind
├── components/
│   ├── BookEvent.tsx                # Event booking form component
│   ├── EventCard.tsx                # Event display card component
│   ├── EventDetail.tsx              # Detailed event view component
│   ├── ExploreBtn.tsx               # Explore/CTA button component
│   ├── Footer.tsx                   # Site footer component
│   ├── LightRays.tsx                # WebGL background animation (OGL)
│   ├── LightRays.css                # Light rays animation styles
│   ├── LoadingSpinner.tsx           # Loading indicator component
│   └── Navbar.tsx                   # Navigation bar component
├── database/
│   ├── index.ts                     # Database connection setup
│   ├── event.model.ts               # Event Mongoose schema & types
│   └── booking.model.ts             # Booking Mongoose schema & types
├── lib/
│   ├── actions/
│   │   ├── event.actions.ts         # Server actions for events (CRUD)
│   │   └── booking.actions.ts       # Server actions for bookings
│   ├── constants.ts                 # App constants & config
│   ├── mongodb.ts                   # MongoDB connection utility
│   └── utils.ts                     # General helper utilities
├── public/
│   ├── icons/                       # SVG icon assets
│   └── readme/                      # README screenshot images
├── components.json                  # shadcn/ui component config
├── next.config.ts                   # Next.js configuration
├── postcss.config.mjs              # PostCSS config (Tailwind v4)
├── tsconfig.json                    # TypeScript configuration
├── eslint.config.mjs               # ESLint flat config
├── instrumentation-client.ts       # Next.js instrumentation
└── package.json                     # Dependencies & scripts
```

## 🎯 Key Features Explained

### Event Management
- **Rich Event Details**: Comprehensive event information including agenda, organizer details, and tags
- **Image Upload**: Seamless image handling with Cloudinary optimization
- **Dynamic Routing**: SEO-friendly URLs with event slugs

### Booking System
- **Real-time Booking**: Instant event registration with database persistence
- **Analytics Tracking**: User engagement tracking with PostHog
- **Error Handling**: Robust error management and user feedback

### Performance Optimization
- **Component Caching**: Automatic caching with 1-hour TTL
- **React Compiler**: Automatic React optimizations
- **Image Optimization**: Next.js Image component with Cloudinary

### Similar Events Algorithm
- **Tag-based Matching**: Intelligent event recommendations
- **Database Optimization**: Efficient MongoDB queries with exclusion logic

## 🔧 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Analytics by [PostHog](https://posthog.com/)
- Images by [Cloudinary](https://cloudinary.com/)

---

<div align="center">
  <p>Made with ❤️ for the developer community</p>
  <p>
    <a href="https://github.com/amaan-ur-raheman/dev-event">⭐ Star this repo</a> •
    <a href="https://github.com/amaan-ur-raheman/dev-event/issues">🐛 Report Bug</a> •
    <a href="https://github.com/amaan-ur-raheman/dev-event/issues">💡 Request Feature</a>
  </p>
</div>
