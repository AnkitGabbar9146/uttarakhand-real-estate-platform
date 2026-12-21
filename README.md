# Uttarakhand Real Estate Platform

## Project Overview

Uttarakhand Real Estate Platform is a responsive frontend application for exploring properties across Uttarakhand. Users can browse properties by location, property category and transaction type, and view individual property details.

The application is developed using React, Vite and custom CSS with a reusable component structure. It currently uses local sample property data.

## Project Objectives

- Provide a simple property browsing interface.
- Support property search and filtering.
- Display property information in an organized manner.
- Provide an agent registration form preview.
- Support mobile, tablet and desktop screens.
- Maintain readable and reusable code.

## Features

- Responsive homepage and mobile navigation.
- Property search by location, category and transaction type.
- Buy, Rent, Lease and Any filter options.
- Property categories and featured listings.
- Individual property details pages.
- Location-based property browsing.
- Agent registration form with frontend validation.
- Empty search results and clear filter options.
- Responsive hero images and property thumbnails.
- Image fallback for unavailable property images.
- Lazy loading of application pages and property card images.
- Loading states, rendering error handling and invalid route handling.
- Browser tab title and route-based scrolling.

## Technology Stack

- HTML5, CSS3 and JavaScript
- React.js
- Vite
- React Router DOM
- Lucide React
- Oxlint
- Git and GitHub

## Project Structure

text
Uttarakhand-real-estate-platform/
|-- public/
|   |-- favicon.svg
|-- src/
|   |-- assets/
|   |   |-- dehradun-apartment.jpg
|   |   |-- dehradun-apartment-small.webp
|   |   |-- hill-cottage.jpg
|   |   |-- hill-cottage-small.webp
|   |   |-- hillside-plot.jpg
|   |   |-- hillside-plot-small.webp
|   |   |-- uttarakhand-hero.jpg
|   |   |-- uttarakhand-hero-mobile.webp
|   |-- components/
|   |   |-- AgentSection.jsx
|   |   |-- CategoryCard.jsx
|   |   |-- ErrorBoundary.jsx
|   |   |-- FeaturedProperties.jsx
|   |   |-- Footer.jsx
|   |   |-- Hero.jsx
|   |   |-- HowItWorks.jsx
|   |   |-- LocationSection.jsx
|   |   |-- Navbar.jsx
|   |   |-- PageTitle.jsx
|   |   |-- PropertyCard.jsx
|   |   |-- PropertyCategories.jsx
|   |   |-- PropertyImage.jsx
|   |   |-- ScrollToTop.jsx
|   |   |-- SearchBar.jsx
|   |-- data/
|   |   |-- properties.js
|   |-- pages/
|   |   |-- AgentRegistration.jsx
|   |   |-- Home.jsx
|   |   |-- NotFound.jsx
|   |   |-- Properties.jsx
|   |   |-- PropertyDetails.jsx
|   |-- styles/
|   |   |-- global.css
|   |-- App.jsx
|   |-- main.jsx
|-- .gitignore
|-- .oxlintrc.json
|-- index.html
|-- package.json
|-- package-lock.json
|-- README.md
|-- vite.config.js

## Installation and Setup

### Prerequisites

- Node.js compatible with the installed Vite version
- npm
- Visual Studio Code or another code editor
- Git for version control

### Step 1

Open the project folder in Visual Studio Code and open the terminal.

### Step 2

Install dependencies using the existing lock file.

bash
npm ci

### Step 3

Start the development server.

bash
npm run dev

## Available Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start the development server |
| `npm run lint` | Check source code for lint errors and warnings |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build locally |

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Homepage |
| `/properties` | Property listing page |
| `/properties/:id` | Individual property details |
| `/agents/register` | Agent registration preview |
| Unmatched routes | Page not found |

Property filters are managed using URL query parameters.

text
/properties?transactionType=Buy
/properties?transactionType=Rent
/properties?transactionType=Lease
/properties?location=Dehradun
/properties?propertyType=Residential

## Component Overview

| Component | Responsibility |
| --- | --- |
| Navbar | Main navigation and responsive mobile menu |
| Hero | Homepage introduction and responsive background image |
| SearchBar | Transaction, location and property category search |
| PropertyCategories | Property category browsing |
| CategoryCard | Reusable property category card |
| FeaturedProperties | Selected properties on the homepage |
| PropertyCard | Property summary and details navigation |
| PropertyImage | Image display and fallback handling |
| LocationSection | Location-based property navigation |
| HowItWorks | Explanation of the property browsing process |
| AgentSection | Navigation to the agent registration preview |
| Footer | Property links, quick links and copyright information |
| ScrollToTop | Scroll handling during route navigation |
| PageTitle | Sets the browser tab title for the application |
| ErrorBoundary | Fallback interface for React rendering errors |

## Page Overview

### Home

Contains the navigation, hero, search, property categories, featured properties, locations, browsing instructions, agent section and footer.

### Properties

Displays properties matching the selected filters. Users can clear filters, view empty search results and open property details.

### PropertyDetails

Displays the selected property's image, price, location, category, area, description and available room information. Invalid property IDs display a property not found message.

### AgentRegistration

Provides a registration form preview with required field, email, phone number and consent validation. Successful validation does not submit or store a registration.

### NotFound

Displays a page not found message for unmatched application routes and provides navigation back to the homepage.

## Property Data

Property data is maintained in `src/data/properties.js`.

Each property contains its ID, title, category, transaction type, location, numeric price, display price, area, area unit, available bedroom and bathroom counts, main image, thumbnail, description and featured status.

The current sample data includes three properties for sale, one property for rent and one property for lease. The Commercial category is available as a filter, but no commercial sample listings are currently included.

The local data can be replaced with backend API responses when backend integration is available.

## Styling and Responsive Design

The main stylesheet is `src/styles/global.css`.

The application uses a green and cream color theme, reusable CSS styles, Flexbox, Grid and media queries. Responsive layouts support mobile, tablet and desktop screens.

## Performance

- Separate mobile and desktop hero images.
- Hero image preloading based on screen width.
- Smaller WebP thumbnails for property cards.
- Lazy loading of property card images.
- Route-based code splitting for non-homepage routes.

## Testing and Code Quality

Oxlint is used for source code checks.

bash
npm run lint

Use the following manual testing checklist before submission or deployment:

- Check homepage rendering and navigation links.
- Test Buy, Rent, Lease and Any filters.
- Test location and property category filters.
- Check empty results and clear filter behavior.
- Open property details and verify back navigation.
- Test valid and invalid agent registration form inputs using sample information.
- Check invalid routes and unavailable property IDs.
- Verify image loading and fallback behavior.
- Check mobile navigation and responsive layouts.
- Check the browser console for application errors.
- Verify the production preview and review Lighthouse results.

Automated application tests are not currently configured. Lint checks do not replace functional browser testing.

## Production Build

Generate the production build.

bash
npm run build

The production files are generated in the `dist` folder.

Preview the build locally.

bash
npm run preview

For deployment, configure the hosting server to serve `index.html` for client-side application routes. The preview server is intended for local build verification, not production hosting.

## Project Maintenance

- Update property information in `src/data/properties.js`.
- Update shared styling in `src/styles/global.css`.
- Maintain reusable interface components in `src/components/`.
- Maintain application pages in `src/pages/`.
- Maintain route configuration in `src/App.jsx`.
- Keep `package-lock.json` in version control.
- Run lint checks, generate a production build and test the affected features after making changes.

## Current Limitations

- Property listings use local sample data rather than a live database.
- User authentication and account management are not implemented.
- Agent registration is limited to frontend validation and does not submit or store data.
- Additional property data is required, particularly for commercial listings.
- Live property enquiries and agent contact services are not implemented.
- Backend integration and automated application tests are not currently available.

## Developer Information

Name: Ankit Kumar

Role: Frontend Developer

Project: Uttarakhand Real Estate Platform

GitHub: https://github.com/AnkitGabbar9146
