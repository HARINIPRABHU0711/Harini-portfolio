# Harini Prabhu - Full Stack Developer Portfolio

Enterprise Portfolio Website built with **Angular 20**, **Angular Material**, **TypeScript**, and **SCSS**.

## 🚀 Live Demo & Netlify Deployment

This project includes a ready-to-deploy configuration in [`netlify.toml`](file:///c:/Users/Harini.Prabhu/Downloads/project/netlify.toml).

### Option 1: Instant Launch with Netlify Drop (Fastest, No CLI needed)
1. Open [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the folder:
   `c:\Users\Harini.Prabhu\Downloads\project\dist\harini-portfolio\browser`
3. Netlify will deploy it instantly and provide your public URL (e.g., `https://harini-prabhu.netlify.app`).

### Option 2: Continuous Deployment via GitHub (Recommended for automatic updates)
1. Push this project to your GitHub account:
   ```bash
   git remote add origin https://github.com/<your-username>/harini-portfolio.git
   git branch -M main
   git push -u origin main
   ```
2. In [Netlify Dashboard](https://app.netlify.com), click **Add new site** > **Import an existing project**.
3. Select your GitHub repository. Netlify automatically reads [`netlify.toml`](file:///c:/Users/Harini.Prabhu/Downloads/project/netlify.toml) (`npm run build` and `dist/harini-portfolio/browser`).
4. Click **Deploy**. Any future commit you push will automatically update the live site.

### Option 3: Deploy via Netlify CLI
Run the following in PowerShell:
```bash
npx netlify deploy --prod --dir=dist/harini-portfolio/browser
```

---

## 💻 Local Development

To run the application locally on `http://localhost:4200`:
```bash
npm start
```

To build for production:
```bash
npm run build
```

---

## 🛠️ Features Included

- **Enterprise Design System**: Clean modern layout with Ocean Azure and Mint Green accents and responsive light/dark themes.
- **Enterprise Project Deep-Dives**:
  - Oilfield Asset Monitoring System
  - HR Management Application
  - Staff Maintenance & Administration Platform
  - Automation & Configuration Suite
- **Skills Matrix & Progress Bars**: Angular, React.js, TypeScript, Node.js, SQL/MySQL, Python, and Git.
- **Spot Award Recognition & Education**: Avinashilingam Institute (B.E. CSE) & Bizmetric Private Limited Spot Award.
- **One-Click Download / Print Resume**: Generates a clean print-optimized CV matching standard ATS formatting without browser header/footer clutter.
- **Dark / Light Theme Toggle**: Seamless mode switching.
- **Direct Contact & Mailto Trigger**: Instant email client launcher and copy-to-clipboard buttons.
