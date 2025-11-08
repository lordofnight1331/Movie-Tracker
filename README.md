Movies & TV Show Tracker
A Capstone Project built using ReactJS and The Movie Database (TMDB) API.

Project Overview
The Movies & TV Show Tracker is a fully functional and responsive web application developed using ReactJS. It allows users to discover, explore, and organize movies and television series in a user-friendly interface. Users can browse trending and popular titles, search for specific content, view detailed information, and manage a personalized Watchlist that persists across sessions using LocalStorage.

The application is designed to simulate a real-world entertainment-tracking platform like IMDb or Netflix’s “My List,” but implemented as a lightweight front-end solution demonstrating mastery in ReactJS component-based architecture, API integration, and responsive design principles.

This system’s aim extends beyond mere entertainment browsing — it serves as a capstone demonstration of modern web development skills, integrating programming logic, UI design, data management, and state handling into one coherent and scalable project.

Objectives
The project was developed to achieve the following goals:

Implement a modular React architecture to promote scalability, maintainability, and reusability.

Integrate a third-party API (TMDB) to fetch real-time movie and TV show data.

Develop an interactive Search and Filtering system for efficient content discovery.

Create a responsive and visually appealing interface using Tailwind CSS.

Enable user-based operations like managing a Watchlist/Favorites feature with LocalStorage persistence.

Ensure smooth navigation across pages using React Router DOM for client-side routing.

Handle asynchronous operations, errors, and loading states effectively to improve UX.

Include mock authentication with access-restricted routes for specific sections like the Watchlist.

Apply proper React Hooks (useState, useEffect, custom hooks) for component-level state and side-effect management.

Build a professional-grade academic project showcasing contemporary ReactJS skills.

Conceptual Design
The Movies & TV Show Tracker is structured around five key modules:

Home Page – Displays popular and trending media.

Movies Page – Specifically focuses on movie listings, dynamically fetched from TMDB.

TV Shows Page – Displays trending and top-rated television series.

Details View – Provides an in-depth view of a selected movie/TV show including its synopsis, genre, ratings, release date, and available cast.

Watchlist Page – Allows users to view and manage saved titles, stored via LocalStorage persistence.

All data is fetched from The Movie Database (TMDB) API, ensuring that the lists and details are dynamically updated based on real-world content trends.

Features & Functionalities
 Core Functionalities
Home Page:

A visually welcoming section that displays curated trending and popular content.

Includes navigation links and a responsive layout optimized for all devices.

Search Bar:

A controlled input field for searching movies or TV shows by keyword.

Automatically fetches suggestions and displays corresponding search results in a grid layout.

Movies & TV Listing Pages:

Fetch popular, top-rated, and currently trending titles.

Cards display posters, titles, release years, and ratings.

Titles are presented using reusable Card components for both movies and TV shows.

Details Page:

Provides full information about a selected movie or series.

Displays poster, description, ratings, genres, cast members, release date, and production details.

Allows adding/removing the title from the personal Watchlist.

Watchlist:

Users can save or remove movies/TV shows for later viewing.

Data persistence is handled via LocalStorage, ensuring the list remains intact even after refreshing the page.

User Feedback System:

Displays customized toast messages (“Added to Watchlist,” “Removed from Watchlist,” etc.)

Implements interactive loading spinners for content fetches.

Graceful error handling with descriptive messages for network or API failures.

Authentication System (Mock):

Basic login page using predefined credentials.

Implements protected routes so only authenticated users can access the Watchlist.

Redirects unauthenticated users to the login page when attempting restricted access.

 Technologies Used
Technology	Purpose
ReactJS	Core frontend framework for building modular user interfaces
React Router DOM	Client-side routing and navigation management
Tailwind CSS	Modern utility-first CSS framework for styling
Axios	Promise-based HTTP client to handle API requests
Context API	Global state management (specifically for watchlist and authentication)
JavaScript (ES6+)	Logic handling, component behavior, and DOM manipulation
TMDB API (The Movie Database)	Third-party API integration for real movie and TV show data
LocalStorage API	Client-side persistence layer for watchlist items
This tech stack ensures a balance between performance, visual design, and maintainability, aligning with modern industry standards in frontend development.

 Application Architecture
The application adheres to a component-based architecture following React’s modular structure. The structure emphasizes reusability, clear separation of concerns, and scalable development practices.

Directory Structure
text
src/
├── components/         # Reusable components like Header, Footer, Cards, Loaders
├── pages/              # Main routes (Home, Movies, TVShows, Details, Watchlist)
├── context/            # Global state (WatchlistContext, AuthContext)
├── hooks/              # Custom hooks (useApiFetch, useWatchlist)
├── services/           # API integration modules (tmdbApi.js)
├── assets/             # Images, icons, and static assets
├── App.js              # Central app structure with React Router
├── index.js            # Root file and application entry point
└── index.css           # Base global styles using TailwindCSS utilities
Each component’s logic is isolated and organized to ensure readability, debugging ease, and modular scalability.

 Implementation Details
Application State
React’s useState and useEffect hooks are heavily used to manage dynamic states such as fetched data, watchlist contents, and UI triggers like errors and loading conditions.
Context API is implemented to manage global watchlist data and authentication state, enabling seamless data sharing across components.

Data Fetching
All API interactions are performed asynchronously using Axios, which communicates with TMDB endpoints such as:

/movie/popular

/movie/top_rated

/trending/all/week

/tv/top_rated

The system dynamically updates UI components based on fetched data while rendering loading indicators and error messages during asynchronous operations.

UI and Responsiveness
Tailwind CSS is implemented to ensure fully responsive layouts that adapt to mobile, tablet, and desktop screen sizes.
Custom responsiveness is added using Tailwind’s utility classes such as sm:, md:, and lg: breakpoints.

Authentication & Protected Routing
A mock authentication system is implemented for demonstration purposes:

Users can log in with preset credentials (demo / password123).

Once authenticated, a JSON object is stored in LocalStorage.

The ProtectedRoute component ensures access control for the /watchlist route by redirecting unauthenticated users to the Login page.

Data Persistence
Watchlist data is permanently cached using the LocalStorage API.
When a user adds shows or movies to their list, a serialized JSON array is stored locally and reloaded on app restart. This ensures data resilience without requiring a backend database.

Custom Hooks
Two primary custom hooks are defined:

useApiFetch: Handles API calls, loading state, and error handling.

useWatchlist: Centralized logic for adding/removing titles and checking if an item already exists in the list.

This practice promotes cleaner code and reusability across multiple components.

Performance Optimization
Implemented React.memo wrappers in key UI components like MovieCard and TvShowCard to prevent unnecessary re-renders.

Lazy image loading ensures optimized performance in listing grids.

Asynchronous fetching methods are used effectively to minimize blocking operations and improve FPS response.

Error Handling
Error handling is gracefully managed through:

UI-level fallback components (ErrorMessage.js)

Detailed visual feedback for missing API data.

Network or API-related errors trigger descriptive toasts or fallback screens.

User Interface Design
The visual layout is crafted to simulate a cinematic experience:

Dark theme design resembling streaming services.

Typography chosen for clarity and hierarchy using Tailwind’s typographic utilities.

Hover animations and transitions applied to all interactive elements (cards, search bar, and buttons).

Sticky header with a functional navigation bar allowing quick access to all sections.

Key Pages Summary
Page	Description
Home	Displays curated trending movies and TV shows from TMDB
Movies	Dedicated section for discovering popular movies
TV Shows	Similar layout for trending and top-rated TV shows
Details Page	Provides a comprehensive overview with cast and genre info
Watchlist	Personalized list of saved titles (persistent)
Login Page	Simple authentication interface for user access control
User Flow
Home Page: User arrives and views trending content.

Navigation: Header allows access to “Movies,” “TV Shows,” and “Watchlist.”

Search: User enters keywords in the search bar.

Details View: User selects a title for detailed view.

Watchlist Interaction:

Logged-in users can add or remove titles.

Non-logged-in users are redirected to the Login page.

Challenges & Solutions
Challenge	Solution
Dynamic API data rendering	Implemented reusable components and hooks for API fetching
UI responsiveness	Applied Tailwind variants and grid-based layouts
Watchlist duplication	Created validation through custom hook logic
Mock authentication	Integrated context-based global state across components
API Rate Limiting	Optimized API calls with pagination and caching strategies
Future Enhancements
Implement pagination and infinite scroll for long result lists.

Integrate real user authentication (Firebase or Supabase).

Allow sorting and filtering (by genre, release year, or rating).

Add support for trailers via embedded YouTube/TMDB video API.

Introduce dark/light theme toggle and enhanced accessibility options.

Deploy using Vercel or Netlify for public access.

Installation Summary
bash
# Clone repository
git clone https://github.com/your-username/movies-tv-tracker.git

# Navigate to folder
cd movies-tv-tracker

# Install dependencies
npm install

# Add .env file
REACT_APP_TMDB_API_KEY=your_api_key_here
REACT_APP_TMDB_BASE_URL=https://api.themoviedb.org/3
REACT_APP_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p

# Start development server
npm start
Credits
This project was built using ReactJS, Tailwind CSS, and The Movie Database API for educational purposes.
Special thanks to the TMDB team for providing free and reliable media data.

Developer: Rajnish Singh
Project Type: Capstone Project (ReactJS Application)
Mentor/Instructor: [Insert instructor/guide name if applicable]

License
This application is for educational and demonstrative purposes only.
TMDB data and logos are used under their respective terms of service.
No commercial use is allowed without TMDB approval.