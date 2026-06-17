# React Toggle Component

A small reusable toggle-switch component built with **React** and **Vite**.  
The component demonstrates state management, user interaction, component reuse, basic accessibility, and CSS styling.

## Features

- Reusable `ToggleSwitch` React component
- Interactive button that updates the application state
- Visible enabled/disabled status message
- Keyboard-accessible switch control
- Responsive styling
- Minimal Vite development environment

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite

## Project Structure

```text
react-toggle-component/
├── src/
│   ├── components/
│   │   └── ToggleSwitch.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Run Locally

### Prerequisites

Install a current LTS version of [Node.js](https://nodejs.org/). Node.js includes npm.

### Installation

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project directory:

```bash
cd react-toggle-component
```

3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown in the terminal, normally:

```text
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Interactive Behavior

Clicking the toggle switch changes its visual state and updates the message below it from **disabled** to **enabled**, or from **enabled** to **disabled**.

## Component Usage

```jsx
const [enabled, setEnabled] = useState(false);

<ToggleSwitch
  label="Email notifications"
  checked={enabled}
  onChange={setEnabled}
/>;
```

## Accessibility

The button uses `role="switch"` and `aria-checked` so assistive technologies can identify its current state.
