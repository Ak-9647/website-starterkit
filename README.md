# Luminous AI Social Automation Starter Kit

A modern, dark-themed landing page starter kit with an integrated AI chatbot assistant powered by Google's Gemini API. Built with Next.js 14, TypeScript, TailwindCSS, and Framer Motion.

![Luminous Preview](./preview.png)

## ✨ Features

### Landing Page
- 🌙 **Dark Theme** - Sleek black background with vibrant orange/amber accents
- 🎬 **Smooth Animations** - Scroll-triggered animations powered by Framer Motion
- 📊 **Performance Dashboard** - Interactive metrics cards with animated counters
- 💰 **Pricing Section** - Three-tier pricing with monthly/yearly toggle
- 🎠 **Testimonials Carousel** - Customer reviews with smooth transitions
- 📱 **Fully Responsive** - Looks great on all devices
- ♿ **Accessible** - Built with accessibility in mind

### AI Chatbot
- 🤖 **Gemini AI Powered** - Intelligent responses using Google's Gemini 1.5 Flash
- 💬 **Context-Aware** - Pre-loaded with knowledge about the platform
- ⚡ **Quick Actions** - One-click quick question buttons
- ✨ **Beautiful UI** - Glassmorphism design with smooth animations
- 📲 **Always Available** - Floating button in bottom-right corner

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- A Google Gemini API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/luminous-starter.git
   cd luminous-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Then edit `.env.local` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Getting a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key and add it to your `.env.local` file

> **Note:** The free tier includes 60 requests per minute, which is plenty for development and small projects.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # Gemini API endpoint
│   ├── globals.css           # Design system & utilities
│   ├── layout.tsx            # Root layout with fonts
│   └── page.tsx              # Main landing page
├── components/
│   ├── sections/
│   │   ├── Hero.tsx          # Hero section
│   │   ├── Dashboard.tsx     # Performance dashboard
│   │   ├── Features.tsx      # Features grid
│   │   ├── HowItWorks.tsx    # 4-step process
│   │   ├── Testimonials.tsx  # Customer reviews
│   │   ├── Pricing.tsx       # Pricing cards
│   │   ├── CTA.tsx           # Call-to-action
│   │   └── Footer.tsx        # Site footer
│   ├── AnimatedCounter.tsx   # Animated numbers
│   └── Chatbot.tsx           # AI chatbot component
└── lib/
    ├── animations.ts         # Framer Motion variants
    └── gemini.ts             # Gemini API client
```

## 🎨 Customization

### Colors
Edit the CSS custom properties in `src/app/globals.css`:

```css
:root {
  /* Primary - Orange/Amber */
  --color-primary: #f97316;
  --color-primary-light: #fb923c;
  --color-primary-dark: #ea580c;
  
  /* Secondary - Yellow/Gold */
  --color-secondary: #facc15;
  
  /* Background */
  --color-background: #050505;
  --color-surface: #0a0a0a;
}
```

### Content
Each section component contains its own data. To customize:

1. **Hero** - Edit `src/components/sections/Hero.tsx`
2. **Features** - Modify the `features` array in `Features.tsx`
3. **Pricing** - Update the `plans` array in `Pricing.tsx`
4. **Testimonials** - Edit the `testimonials` array in `Testimonials.tsx`

### Chatbot Knowledge
Update the `SYSTEM_PROMPT` in `src/lib/gemini.ts` to customize what the AI knows about your product.

## 🏗️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 14](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [TailwindCSS](https://tailwindcss.com/) | Utility-first CSS |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [Google Gemini](https://ai.google.dev/) | AI chatbot |
| [Lucide React](https://lucide.dev/) | Icons |

## 📦 Available Scripts

```bash
# Development
npm run dev         # Start dev server at http://localhost:3000

# Production
npm run build       # Build for production
npm run start       # Start production server

# Code Quality
npm run lint        # Run ESLint
npm run type-check  # Run TypeScript type checking
```

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your `GEMINI_API_KEY` environment variable
4. Deploy!

### Netlify
1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Add your environment variable
4. Deploy!

### Self-hosted
```bash
npm run build
npm run start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspired by [Aura.build](https://aura.build)
- Icons by [Lucide](https://lucide.dev)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

Built with ❤️ using Next.js, Framer Motion & Gemini AI
