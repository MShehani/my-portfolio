# 🌟 D.M. Madhushika Shehani - Personal Web Portfolio

> **Aspiring Data Analyst | Industrial IT Undergraduate**  
> *Uva Wellassa University of Sri Lanka*

A modern, fast, responsive Personal Web Portfolio built with **React (Vite)**, designed specifically for showcasing Data Analytics, Business Intelligence (Power BI / Excel / SQL / Python), and Web Development projects.

---

## 🚀 Quick Start (Local Development)

### 1. Development Server එක Run කරන්න:
```bash
npm run dev
```
Terminal එකේ ලැබෙන Local URL එක (e.g. `http://localhost:5173`) Browser එකේ Open කරලා Portfolio එක බලන්න පුළුවන්.

### 2. Production Build එකක් හදන්න:
```bash
npm run build
```

---

## ✏️ Portfolio එකේ විස්තර වෙනස් කරගන්නේ කොහොමද?

සියලුම පුද්ගලික තොරතුරු, Projects, Skills සහ Links එකම file එකක පිළිවෙලට සකස් කර ඇත:
👉 **[`src/data/portfolioData.js`](src/data/portfolioData.js)**

මෙම file එක open කර ඔබගේ:
- **Email, LinkedIn URL, GitHub URL**
- **CV Link** (`public/resume.pdf` එකක් දමා `cvUrl: '/resume.pdf'` ලෙස සැකසිය හැක)
- **Projects Details & GitHub Links**
- **Skills & About Me** විස්තර ඉතා පහසුවෙන් Update කරගත හැක.

---

## 🌐 Free Deploy කරගන්නේ කොහොමද?

### ක්‍රමය 1: Vercel හරහා Deploy කිරීම (වඩාත්ම නිර්දේශිත සහ පහසුම ක්‍රමය)
1. මෙම Project එක GitHub Repository එකකට Push කරන්න:
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. [Vercel](https://vercel.com) වෙත ගොස් ඔබගේ GitHub Account එකෙන් Sign in වන්න.
3. **"Add New Project"** ක්ලික් කර ඔබගේ Portfolio Repository එක Select කර **"Deploy"** ඔබන්න.
4. තත්පර 30කින් ඔබට නොමිලේ Live URL එකක් (e.g. `shehani-portfolio.vercel.app`) ලැබේ!

### ක්‍රමය 2: GitHub Pages හරහා Deploy කිරීම
1. `npm install gh-pages --save-dev`
2. `package.json` හි `"homepage": "https://<your-username>.github.io/<repo-name>"` එක් කරන්න.
3. `package.json` scripts වලට `"deploy": "gh-pages -d dist"` එක් කරන්න.
4. `npm run build && npm run deploy` ධාවනය කරන්න.
