# Peptide Calculator

## Project Overview

The Peptide Calculator is a web-based educational application developed for CIS 375 – Software Engineering I at the University of Michigan-Dearborn.

The application simplifies concentration and mathematical unit conversions through a responsive and user-friendly interface.

## Features

- Concentration calculations
- Forward and reverse unit conversions
- Milligram and microgram switching
- U-100 syringe capacity selection
- Input and capacity validation
- Error handling
- Reset functionality
- Dark-themed user interface

## Technologies Used

- React
- TypeScript
- Vite
- CSS
- Vitest
- ESLint
- Git and GitHub

## Project Architecture

The application follows modular software design and separation of concerns.

- `App.tsx` — User interface and state management
- `App.css` — Application styling
- `calculator.ts` — Calculation and conversion logic
- `validation.ts` — Reusable input validation functions
- `calculator.test.ts` — Calculation unit tests
- `validation.test.ts` — Input validation unit tests

## Installation

Clone the repository:

```bash
git clone https://github.com/mhamida2/peptide-calculator.git
cd peptide-calculator
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173/` in a web browser.

## Testing

Run the automated unit tests:

```bash
npm test
```

Check code quality:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

The initial test suite contains 17 passing unit tests covering calculations, conversions, input validation and capacity boundaries.

## Software Engineering Practices

- Git feature branches
- Pull requests and merging
- Modular programming
- Separation of concerns
- Code refactoring
- Automated unit testing
- Static code analysis
- Production build verification

## Future Improvements

The following features from the original proposal were deferred to a future release:

- Peptide blend calculations
- Visual syringe guide
- Saved calculator presets
- Quick selection buttons

## Disclaimer

This application is an educational software prototype for mathematical conversions. It is not intended to provide medical advice, dosage recommendations or injection instructions.

## Author

Mohamad Hamida

University of Michigan-Dearborn

CIS 375 – Software Engineering I

Fall 2026