Geo Data Dashboard

A high-performance React application for visualizing geographic project data through a synchronized data table and interactive map.

Project Overview

This dashboard enables users to explore and interact with a large dataset of 5000+ geo-located projects across major Indian cities and sectors projects. The interface consists of a split-screen layout featuring a virtualized data table and a Leaflet-powered map. The application demonstrates efficient frontend data handling, UI performance optimization, and real-time synchronization between spatial and tabular data.

Tech Stack

React (Functional Components + Hooks) – Core UI framework

Vite – Development and build tool

Leaflet & React-Leaflet – Map rendering and interaction

React-Window – Virtualization for efficient large-list rendering

React-Virtualized-Auto-Sizer – Dynamic sizing for virtualized lists

Architecture & Design Decisions
State Management

The application uses local React state (useState, useMemo) lifted to the Dashboard component. This acts as the single source of truth for:

projects (dataset)

selectedProjectId (currently selected item)

searchText (filter input)

This ensures clean synchronization between the table and the map without introducing unnecessary complexity like Redux.

Map & Table Synchronization

A shared selection state connects both UI components:

Clicking a table row highlights the corresponding marker and smoothly centers the map using that project's latitude and longitude.

Clicking a map marker highlights the corresponding table row.

This bidirectional interaction ensures both spatial and tabular views always reflect the same selected project.

Data Handling

The application uses a locally provided mock dataset (JSON) to simulate paginated API data. All filtering and sorting are performed on the client side for fast and responsive interaction.

The map uses the latitude and longitude values directly from the dataset, ensuring the project remains fully frontend-based and aligned with assignment constraints.

Performance Optimization

Handling large datasets efficiently was a key focus:

List Virtualization using react-window ensures only visible rows render, allowing smooth performance with 5000+ Projects entries.

Memoization (useMemo) prevents unnecessary recalculations during filtering and sorting.

Map markers update only when filtered data changes, reducing re-render overhead.

Layout & UI

A responsive Flexbox layout divides the screen between the data table and map view. Visual hierarchy, spacing, and subtle UI enhancements were added to improve readability and user experience while keeping the design clean and professional.

Features
Data Table

Displays Project Name, Latitude, Longitude, Status, and Last Updated

Client-side sorting

Search filtering

Click-to-select rows

Virtualized rendering for performance

Map

Plots all filtered projects as markers

Highlights the selected project with a distinct marker

Smooth "fly-to" animation when a project is selected

Marker click highlights corresponding table row

Synchronization

The table and map remain fully synchronized via shared state in the parent Dashboard component.

Setup Instructions
Install Dependencies
npm install

Run Development Server
npm run dev


Open in browser:

http://localhost:5174

Build for Production
npm run build

# steps to start the Dashboard:- 
Step 1: Clone the repository
git clone https://github.com/your-username/geo-data-dashboard.git

cd geo-data-dashboard

Step 2: Install dependencies
npm install

Step 3: Start the development server
npm run dev

Step 4: Open in your browser
http://localhost:5174

Time Spent on Assignment: 7-10 hours

Project setup & architecture – React + Vite setup, layout structure, and map integration

Data table development – Virtualized table, sorting, and search functionality

Map features – Marker plotting, popups, and fly-to interactions

Synchronization logic – Two-way interaction between table and map

Performance optimization – Virtualization, marker clustering, and memoization

Testing & debugging – Fixing edge cases and ensuring smooth UX

Key Learnings

Managing shared state between independent UI components

Synchronizing spatial visualization with tabular data

Optimizing performance for large datasets in React

Structuring a scalable frontend architecture with clear separation of concerns



