# Employee Performance Dashboard

A simple web dashboard to analyze employee performance.  
This dashboard displays:

- **Top Performer** – The employee who completed the most tasks.
- **High Rated Employees** – Number of employees with a rating of 4 or above.
- **Team Performance** – Overall team performance based on average tasks completed.

## Features

- Lightweight HTML, CSS, and JavaScript project.
- Responsive design: works on desktop and mobile screens.
- Interactive dashboard cards with hover effect.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)

## How to Use

1. Clone or download the repository.
2. Open `index.html` in your browser.
3. See the dashboard populate with employee data.

## How to Customize

- Modify employee data in `script.js`:

```js
const employees = [
  { name: "Aman", tasks: [5, 6, 7], rating: 4.2 },
  { name: "Rita", tasks: [3, 4, 5], rating: 3.8 },
  // Add more employees here
];
