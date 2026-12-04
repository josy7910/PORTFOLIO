# Josy Mol J | Portfolio

Personal portfolio website showcasing my projects, skills, experience, and certifications as a Data Science and ML graduate.

**Live site:** [ADD YOUR LIVE LINK HERE](https://your-site-link)

## Features

- Animated, responsive single-page design
- Sections for About, Skills, Experience, Projects, Certifications, and Contact
- Interactive 3D background, cursor glow effect, and floating cards
- Working contact form powered by EmailJS
- Project cards linking to GitHub repos and live sites

## Tech Stack

React, Vite, Tailwind CSS, Framer Motion, EmailJS

## Getting Started

1. **Clone the repo**
   ```bash
   git clone https://github.com/josy7910/PORTFOLIO.git
   cd PORTFOLIO
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your EmailJS keys**

   Create a `.env` file in the project root with your EmailJS credentials. The variable names are used in `src/components/Contact.jsx`.

4. **Run the dev server**
   ```bash
   npm run dev
   ```

   The site opens at `http://localhost:5173`.

## Build for Production

```bash
npm run build
```

The output goes to the `dist` folder.

## Project Structure

```
src/
├── assets/          # images and icons
├── components/      # About, Skills, Experience, Projects, Certifications, Contact, Navbar, Hero...
├── App.jsx
└── main.jsx
```

## Featured Projects

- **Market Basket Analysis:** Apriori association rules on 38,765 transactions, with a Streamlit app
- **SentimentEdge:** stock sentiment vs price dashboard using FinBERT
- **VisionSpec QC:** PCB and magnetic tile defect detection with ResNet50, MobileNetV2, and Grad-CAM
- **FactoryGuard-AI:** CNC machine failure prediction with SHAP explainability
- **Divine Auto CNC Website:** official business website on a custom domain

## Contact

**Josy Mol J** | [GitHub](https://github.com/josy7910) | [LinkedIn](https://www.linkedin.com/in/josymoljoshy)