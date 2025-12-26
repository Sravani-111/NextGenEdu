// Import React library
// React is required to create components and use JSX syntax
import React from 'react';

// Import ReactDOM from react-dom/client
// ReactDOM is used to render React components into the browser DOM
import ReactDOM from 'react-dom/client';

// Import the main App component
// App is the root component of the React application
import App from './App';

// Create a root container for React
// document.getElementById('root') selects the div with id="root" from index.html
// createRoot enables React 18 features like concurrent rendering
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the React application into the root element
root.render(

  // React.StrictMode is a development tool
  // It helps detect potential problems in the app
  // It does NOT affect production builds
  <React.StrictMode>

    {/* Render the main App component */}
    <App />

  </React.StrictMode>
);
