# LifePulse — Emergency Blood Donor Network

## About the Project
Finding a matching blood donor during a medical emergency can be stressful and time-consuming. **LifePulse** is a simple, location-based web app built to help hospitals and patients quickly locate verified blood donors nearby. Instead of calling around blindly, users can open the map, filter by blood group and distance, and reach out to available donors right away.

## Key Features
- **Live Donor Map:** Shows nearby donors on an interactive map with color-coded pins (blue for your location, green for available donors, and gray for unavailable donors).
- **Distance Calculation:** Uses your browser's GPS location to calculate how many kilometers away each donor is and sorts them from closest to farthest.
- **Quick Filters:** Lets you narrow down donors by blood group (`A+`, `O-`, `B+`, etc.), availability status, hospital verification, and search radius (`2 km`, `5 km`, or `15 km`).
- **Emergency Broadcast:** Allows hospitals or patients to post an urgent alert banner at the top of the screen and automatically filters the list to matching donors.
- **Donor Registration:** Anyone can register as a new donor through a quick pop-up form, and their profile stays saved in the browser using `localStorage`.

## Technologies Used
- **HTML5 & CSS3:** For page layout, responsive grid design, modals, and alert animations.
- **JavaScript (ES6):** For filtering donors, calculating distances, handling form submissions, and saving data locally.
- **Leaflet.js & OpenStreetMap:** For rendering the interactive map and custom donor markers.
- **Font Awesome:** For clean UI icons and verified badges.

## How to Run the Project

### Option 1: Using VS Code (Recommended)
1. Download or clone this repository to your computer:
   ```bash
   git clone [https://github.com/samyam347/Blood-Donor/tree/PCPS-FSE-VIVA]
   (https://github.com/samyam347/Blood-Donor/tree/PCPS-FSE-VIVA)


### Option 2: Open Directly in a Browser
1. Open the project folder on your computer.

2. Double-click index.html to launch it in Chrome, Edge, or any modern browser. (Make sure you have an internet connection so the map and icons load properly.)
