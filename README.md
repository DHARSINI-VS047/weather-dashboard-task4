# Weather Dashboard – Task 4

## Project Overview

The Weather Dashboard is a responsive web application that allows users to search for a city and view its current weather information. It uses asynchronous JavaScript and REST APIs to retrieve real-time weather data from Open-Meteo.

## Live Demo

[View Weather Dashboard](https://dharsini-vs047.github.io/weather-dashboard-task4/)

## GitHub Repository

[View Source Code](https://github.com/DHARSINI-VS047/weather-dashboard-task4)

## Features

- Search weather information by city name.
- Display current temperature.
- Show humidity and wind speed.
- Display feels-like temperature.
- Show weather conditions.
- Validate invalid city names.
- Handle API and network errors.
- Responsive design for different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Async/Await
- Open-Meteo REST API

## API Used

**1. Geocoding API**

Used to find the latitude and longitude of a searched city.

`https://geocoding-api.open-meteo.com/v1/search`

**2. Weather Forecast API**

Used to retrieve current weather information.

`https://api.open-meteo.com/v1/forecast`

## Screenshots

### 1. Home Page

![Weather Dashboard Home Page](01-home-page.png)

### 2. Chennai Weather Details

![Chennai Weather Details](02-chennai-weather.png)

### 3. Invalid Input Validation

![Invalid Input Validation](03-invalid-input.png)

## Project Structure

```text
weather-dashboard-task4/
│
├── 01-home-page.png
├── 02-chennai-weather.png
├── 03-invalid-input.png
├── README.md
├── index.html
├── script.js
└── style.css
```

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser.
4. Enter a city name in the search box.
5. Click the Search button to view weather information.

## Learning Outcomes

- Understanding asynchronous JavaScript.
- Working with Fetch API.
- Using async and await.
- Fetching data from REST APIs.
- Handling JSON responses.
- Implementing error handling and input validation.
- Creating a responsive web application.

## Internship Details

**Program:** VirtualWorks Full Stack Development Internship Program

**Task:** Task 4 – Weather Dashboard

**Status:** Completed
