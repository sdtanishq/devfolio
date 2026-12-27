# DevFolio

A minimal, dark-themed personal developer portfolio built with React, Vite, React Router, and Tailwind CSS. It demonstrates multi-page routing, nested routes, dynamic URL parameters, and React Context for shared state.

## Features

- **Multi-Page Navigation**: Seamless client-side routing powered by `react-router-dom` across Home, Projects, Welcome, Contact, and About pages.
- **Nested Project Routes**: Dedicated sub-routes under `/projects` for **Notes**, **Gallery**, and **Cards** rendered via `<Outlet />`.
- **Dynamic Welcome Route**: Uses URL parameters (`/welcome/:user?`) and programmatic navigation (`useNavigate`) to display a personalized greeting.
- **Global Bio with Context API**: Shares developer bio data across the app using `AboutContext`.
- **Controlled Contact Form**: Clean contact UI with React state management for name, email, and message inputs.
- **404 Fallback**: Catch-all route (`*`) rendering a `NotFound` page for unmatched URLs.

## Tech Stack

- **React**
- **Vite**
- **React Router DOM**
- **Tailwind CSS v4**
- **ESLint**

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository (or navigate to your project directory):

   ```bash
   cd devfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal (usually `http://localhost:5173`) to view the app.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs the app in development mode with Hot Module Replacement (HMR). |
| `npm run build` | Builds the app for production to the `dist` folder. |
| `npm run preview` | Locally previews the production build. |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues. |

## Project Structure

```text
devfolio/
├── index.html                  # Entry HTML file (sets title to DevFolio)
├── vite.config.js              # Vite & Tailwind CSS v4 configuration
├── eslint.config.js            # ESLint configuration
└── src/
    ├── App.jsx                 # Route definitions & main layout
    ├── index.css               # Tailwind CSS import
    ├── main.jsx                # BrowserRouter & AboutContext provider setup
    ├── context/
    │   └── AboutContext.jsx    # Shared bio state using React Context
    ├── components/
    │   ├── Navbar.jsx          # Top navigation bar
    │   └── Footer.jsx          # Sticky bottom footer
    └── pages/
        ├── Home.jsx            # Landing page
        ├── About.jsx           # Bio (from Context) & skills badges
        ├── Contact.jsx         # Controlled contact form
        ├── Welcome.jsx         # Dynamic greeting using URL params
        ├── Projects.jsx        # Projects hub with nested <Outlet />
        ├── Notes.jsx           # Nested route: /projects/notes
        ├── Gallery.jsx         # Nested route: /projects/gallery
        ├── Cards.jsx           # Nested route: /projects/cards
        └── NotFound.jsx        # Fallback 404 page
```

## Author

**Tanishq Shrivastava**

- [LinkedIn](https://www.linkedin.com/in/sdtanishq/)
- [GitHub](https://github.com/sdtanishq)

## License

This project is open source and available for personal and educational use.