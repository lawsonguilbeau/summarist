# Summarist

Summarist is a book-summary discovery and listening application built around a catalog of selected, recommended, and suggested books. It includes authentication, account preferences, a persistent library, audio playback, and subscription-plan screens.

**Live site:** [Summarist](https://advanced-internship-sigma.vercel.app/)

## Project Overview & Screenshot

Users can explore book recommendations, view book details, listen to summaries, manage a personal library, adjust account settings, and authenticate through email, Google, or a guest account. Book data is retrieved from Firebase Cloud Functions.

<img width="1885" height="888" alt="summarist" src="https://github.com/user-attachments/assets/376e3b1a-2b1e-44d8-b860-7a71c3dcf526" />

<!-- Screenshot/GIF placeholder: Add an image or GIF here in a future update. -->

## Tech Stack

- **Framework:** React 19
- **Build tool:** Vite 8
- **Routing/state:** React Router 7, Redux Toolkit
- **Authentication/data:** Firebase
- **Styling:** Tailwind CSS 4 and custom CSS
- **Language:** TypeScript
- **Node.js:** 20.19+ or 22.12+
- **TypeScript version:** 6.0

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Internet access
- Firebase project credentials if replacing or extending authentication and data services

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/lawsonguilbeau/summarist.git
   cd summarist
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```
