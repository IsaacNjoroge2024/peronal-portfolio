# Isaac Njoroge - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional layout with subtle animations
- **Responsive**: Optimized for all devices and screen sizes
- **Fast Performance**: Built with Next.js 14 and optimized for speed
- **Accessibility**: WCAG compliant with proper semantic markup
- **SEO Optimized**: Meta tags, sitemap, and structured data
- **Interactive Elements**: Smooth animations and hover effects
- **Contact Form**: Working contact form with validation
- **API Integration**: Ready for backend integration

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Custom CSS animations
- **State Management**: React Query
- **Deployment**: Vercel

## 📁 Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── sitemap.ts      # Sitemap generation
├── components/         # React components
│   ├── layout/         # Layout components
│   ├── sections/       # Page sections
│   └── ui/            # Reusable UI components
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
├── types/             # TypeScript type definitions
└── data/              # Static data and constants
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/isaacnjoroge/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_CONTACT_EMAIL=your-email@example.com
NEXT_PUBLIC_GITHUB_URL=https://github.com/yourusername
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/yourusername
```

### Customization

1. **Personal Information**: Update content in each section component
2. **Projects**: Modify the projects array in `src/components/sections/Projects.tsx`
3. **Skills**: Update skills data in `src/components/sections/Skills.tsx`
4. **Experience**: Edit experience data in `src/components/sections/Experience.tsx`
5. **Colors**: Customize the color palette in `tailwind.config.js`
6. **Images**: Add your images to `public/images/`

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktops (1024px and up)
- Large screens (1280px and up)

## ⚡ Performance Optimizations

- **Image Optimization**: Next.js Image component with WebP support
- **Code Splitting**: Automatic code splitting by Next.js
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: Optimized caching strategies
- **Critical CSS**: Inlined critical styles

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically on push

### Manual Deployment

```bash
# Build the project
npm run build

# Start production server
npm run start
```

## 📈 Analytics

The site is ready for analytics integration:
- Google Analytics 4
- Plausible Analytics (privacy-focused)
- Custom event tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

Isaac Njoroge - [isaacnj02@gmail.com](mailto:isaacnj02@gmail.com)

Project Link: [https://github.com/IsaacNjoroge2024/personal-portfolio-frontend](https://github.com/IsaacNjoroge2024/peronal-portfolio-backend)

---

Built with ❤️ by Isaac Njoroge
