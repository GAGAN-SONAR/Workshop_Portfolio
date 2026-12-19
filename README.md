# Gagan G Sonar — Personal Developer Portfolio

A modern, responsive static portfolio website built for **Gagan G Sonar** using **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, and Bootstrap Icons**—with zero build steps required.

## Tech Stack
- **HTML5** (semantic sections, SEO & Open Graph metadata)
- **CSS3** (custom properties, dark/light theming, glassmorphism, responsive layout)
- **Bootstrap 5.3** (grid, navbar collapse, modal, toast, validation utilities)
- **Bootstrap Icons 1.11**
- **Vanilla JavaScript** (theme persistence, scroll spy/progress, project filters, modal population, clipboard copy, form validation)

## Folder Structure
```text
portfolio-2/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   ├── avatar-gagan.svg
    │   ├── project-portfolio.svg
    │   ├── project-upcoming.svg
    │   └── project-workshop.svg
    └── resume/
        └── resume.html
```

## Customization Guide
1. **Add a Real Photo:** Place your headshot in `assets/images/profile.jpg` and update the `<img>` `src` in the Hero section of `index.html`.
2. **Add More Projects:** Duplicate a `.project-item` card in `index.html` and add its modal details in `PROJECTS_DATA` inside `assets/js/script.js`.
3. **Enable Direct Form Submissions:** Create a free [Formspree](https://formspree.io/) endpoint and paste it into the `data-formspree-endpoint` attribute on `#contactForm` in `index.html`.
4. **Custom Resume PDF:** Place a PDF resume in `assets/resume/` and update the "Download Resume" link, or open `assets/resume/resume.html` and click **Print / Save as PDF**.

## Deployment
Host directly on **GitHub Pages**, **Netlify**, or any static web host by uploading the root folder (`index.html` + `assets/`).
# Workshop_Portfolio
In third day of workshop we started to built our portfolio and we done it 
