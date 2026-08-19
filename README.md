# Modern Food Recipe Landing Page

A beautifully designed, responsive food recipe discovery website built with React and Vite. This project demonstrates modern UI/UX practices tailored for culinary and editorial content.

## 🌟 Features

- **Responsive Design**: Flawless layout across Desktop, Tablet, and Mobile devices.
- **Modern Aesthetics**: Vibrant cyan headers, dynamic magenta accents, and generous whitespace.
- **Component-Based Architecture**: Reusable UI components like `RecipeCard`, `ArticleCard`, and `VideoCard`.
- **Dynamic Data Structure**: Content is populated from structured JavaScript arrays (`src/data/`), making it simple to connect to a real backend or CMS later.
- **Interactive Elements**: Hover animations on recipe images, smooth transitions, and a mobile-friendly side menu.
- **Functional Search**: Client-side filtering allowing users to search the latest recipes.

## 🚀 Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Standard CSS with CSS Modules and Variables
- **Icons**: [Lucide React](https://lucide.dev/)

## 📁 Project Structure

```text
src/
├── components/      # Reusable UI elements (Header, Footer, Cards)
├── sections/        # Major layout sections (Hero, LatestRecipes, Shows)
├── data/            # Mock data driving the UI (recipes.js, videos.js)
├── App.jsx          # Main application component
└── index.css        # Global styles and CSS variables
```

## 🛠️ Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd recipe-website
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 🎨 Design Reference

This project was built mimicking the visual hierarchy, layout, and feel of popular food-media websites (like Tasty), utilizing original placeholder content.
