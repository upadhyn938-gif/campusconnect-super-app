
# CampusConnect - Campus Life Super App

## Project Overview

CampusConnect is a responsive web application designed to help college students access campus events, dining options, local weather, and student resources in one convenient place.

The purpose of this project is to simplify everyday campus life by providing a centralized, user-friendly, and accessible platform for students.

## Features

### Home Page
- Current weather information for Lynchburg, Virginia.
- Temperature, humidity, and wind speed.
- Campus announcements.
- Quick navigation to campus events and dining resources.
- Loading messages, API validation, and error handling.

### Campus Events
- Search events by name or category.
- Interactive event filtering.
- Detailed descriptions of sample campus events.
- Feedback messages for matching and unsuccessful searches.
- Upcoming US public holiday information.

### Dining and Student Resources
- Interactive sample dining menus.
- Information about campus dining options.
- Academic support resources.
- Student wellness resources.
- Career development information.
- Campus involvement opportunities.
- Link to the official University of Lynchburg website.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Git and GitHub
- Visual Studio Code
- Live Server
- Chrome DevTools and Lighthouse

## API Integrations

### Open-Meteo API

The Open-Meteo API provides current weather information for Lynchburg, Virginia.

The application retrieves and displays:
- Temperature in Fahrenheit
- Relative humidity
- Wind speed in miles per hour

API documentation: https://open-meteo.com/

### Nager.Date API

The Nager.Date API provides upcoming US public holiday information.

The application filters upcoming holidays, sorts them by date, and displays the next available holiday in a readable format.

API documentation: https://date.nager.at/

Both APIs are publicly accessible and do not require API keys for the requests used in this project.

## Project Structure

    campusconnect-super-app/
    ├── index.html
    ├── events.html
    ├── dining.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── README.md

## Installation and Setup

1. Clone this GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if necessary.
4. Open index.html.
5. Right-click and select Open with Live Server.
6. Use the navigation bar to explore the application.

An internet connection is required to retrieve API data and load Bootstrap from its CDN.

## How to Use

1. Open the home page and click Check Weather to retrieve current weather information.
2. Navigate to Campus Events to browse sample events.
3. Enter an event name or category in the search field and click Search Events.
4. Click View Details to learn more about an event.
5. Navigate to Dining & Resources and click View Sample Menu to explore dining options.
6. Browse student resources and visit the official university website for additional information.

## Responsive Design

CampusConnect uses Bootstrap and custom CSS to support different screen sizes.

The application was visually tested using Chrome DevTools at mobile, tablet, and desktop screen sizes, including:

- Mobile: 375px
- Tablet: 768px
- Desktop: Standard browser window

Responsive navigation, flexible card layouts, and mobile-friendly buttons improve usability across devices.

## Accessibility

Accessibility improvements include:

- Semantic HTML elements
- Descriptive headings and labels
- ARIA attributes
- Keyboard focus indicators
- Improved color contrast
- Responsive layouts
- Reduced motion support
- Accessible dynamic feedback messages

### Lighthouse Accessibility Results

| Page | Accessibility Score |
| --- | --- |
| Home | 100/100 |
| Campus Events | 100/100 |
| Dining & Resources | 100/100 |

All three pages achieved a score of 100 in the automated Lighthouse accessibility audit. Manual accessibility testing remains important.

## Testing

The following features were tested during development:

- Weather API requests
- Public holiday API requests
- Event search and filtering
- Event detail buttons
- Interactive dining menus
- Page navigation
- Mobile and tablet layouts
- Automated accessibility checks

## Deployment

The project is maintained in a GitHub repository and can be deployed using GitHub Pages.

To deploy:

1. Open the GitHub repository.
2. Navigate to Settings.
3. Select Pages.
4. Choose Deploy from a branch.
5. Select the main branch and root folder.
6. Save the deployment settings.

## Current Limitations

Campus events and dining menus contain illustrative sample information rather than confirmed university schedules or live dining menus.

Public holiday information does not represent the university's official academic calendar.

Weather and holiday features depend on external API availability.

## Future Improvements

- Integrate official campus event schedules.
- Add real-time dining menus and operating hours.
- Integrate the university academic calendar.
- Allow students to save favorite events.
- Add personalized reminders and notifications.
- Expand student resource information.
- Introduce user accounts and personalized dashboards.

## Author

Namrata Upadhyaya Acharya

Web Development Final Project - 2026
