# Interactive Resume Portfolio

A modern, responsive portfolio website built with React, Vite, and TailwindCSS. Features a clean, professional design with smooth animations and a fully functional contact form.

## 🌟 Features

- **Responsive Design**: Mobile-first approach, works seamlessly on all devices
- **Interactive UI**: Smooth animations and transitions using Framer Motion
- **Contact Form**: Integrated with EmailJS for easy communication
- **Social Links**: GitHub, LinkedIn, and Instagram integration
- **Document Sections**:
  - About Me with social links
  - Skills showcase
  - Project highlights
  - Education timeline
  - Co-curricular activities
  - Contact form
- **Clean Code**: Organized component structure and data management
- **Performance Optimized**: Fast loading and smooth scrolling

## 🚀 Getting Started

1. Clone the repository:

```bash
git clone [your-repo-url]
cd interactive-resume-portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:
   Create a `.env` file in the root directory:

```env
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
```

4. Run the development server:

```bash
npm run dev
```

## 📦 Built With

- React 18
- Vite 5
- TailwindCSS 3
- Framer Motion
- EmailJS
- React Icons
- Lucide React

## 🛠️ Customization

1. **Personal Information**

   - Edit `src/data/profile.js` to update your details
   - Replace resume.pdf in the `public` folder
   - Update social media links

2. **Styling**
   - Colors can be customized in `tailwind.config.js`
   - Component styles are in their respective files using TailwindCSS

## 🚀 Deployment

1. Build the project:

```bash
npm run build
```

2. Preview the build:

```bash
npm run preview
```

3. Deploy to your preferred platform:
   - Vercel (Recommended)
   - Netlify
   - GitHub Pages

### Deploying to Vercel

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

## 📝 Project Structure

```
interactive-resume-portfolio/
├── public/
│   ├── resume.pdf
│   └── icon.png
├── src/
│   ├── components/
│   ├── sections/
│   ├── data/
│   └── App.jsx
├── .env
└── README.md
```

## ⚙️ Environment Variables

Make sure to set these in your deployment platform:

- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`

## 📄 License

MIT License - Feel free to use this for your own portfolio!

---

Created by Thanush (2025) • [GitHub](https://github.com/Thanush1010) • [LinkedIn](https://www.linkedin.com/in/thanush10)
