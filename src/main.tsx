/**
 * Entry point for the React application.
 * This file initializes the app and renders it into the DOM.
 */

import { StrictMode } from "react";
/**
 * StrictMode is a wrapper component that helps detect potential problems
 * in the app during development by activating additional checks and warnings.
 */

import { createRoot, type Root } from "react-dom/client";
/**
 * createRoot is a React 18+ API to create a root for rendering the React app.
 */

import App from "./App";
/**
 * The main App component of the application.
 * All other components will be rendered inside this component.
 */

import "./styles/index.css";
/**
 * Importing the global CSS file for styling the app.
 * This applies all general styles across the application.
 */

/**
 * Select the HTML element with id "root" and create a React root.
 * The non-null assertion (!) tells TypeScript that this element will definitely exist.
 */
const root: Root = createRoot(document.getElementById("root")!);

/**
 * Render the application inside StrictMode for development checks.
 * The App component is the main component rendered inside the root element.
 */
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
