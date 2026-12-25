# Kush Kumar — Developer Portfolio

A responsive personal software developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

## Quick Customization

- **Profile Photo**: Replace `src/assets/profile.jpeg` with your actual portrait photograph.
- **Resume PDF**: Place your resume at `public/assets/resume.pdf`. Until that file exists, the portfolio automatically hides the direct PDF download and shows a clear status message with an email request option.
- **Personal Info & Social Links**: Edit `src/data/profile.js` (e.g., add your `linkedinUrl` or `leetcodeUrl`, or configure `contact.formEndpoint`).
- **Skills**: Edit `src/data/skills.js`.
- **Projects**: Edit `src/data/projects.js` (e.g., add verified GitHub or live demo URLs when published).
- **Education, Certifications & Internships**: Edit `src/data/education.js`.

## Contact Form (Firebase Firestore)

Contact form submissions are saved directly to the `contactMessages` collection in Firebase Firestore when your Firebase environment variables are configured.

1. Create a project in [Firebase Console](https://console.firebase.google.com/) and register a Web App.
2. Enable **Firestore Database** (Production mode).
3. In **Firestore → Rules**, paste the contents of `firestore.rules` and click **Publish**.
4. Copy `.env.example` to `.env` and fill in your Firebase config values (`VITE_FIREBASE_*`).
5. Restart `npm run dev` (or add the same variables in your hosting provider before running `npm run build`).
6. View incoming messages anytime in **Firebase Console → Firestore Database → `contactMessages`**.

Until the Firebase variables are set, the form safely falls back to `contact.formEndpoint` (if configured) or a pre-filled `mailto:` button.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
