# React Testing Library Demo Project

This project demonstrates comprehensive testing of React components using React Testing Library (RTL) with three different applications: Counter App, Login Form App, and Todo App.

## 🎯 Project Overview

This project contains three fully functional React applications with comprehensive test suites:

1. **Counter App** - A simple counter with increment/decrement functionality
2. **Login Form App** - A login form that displays a welcome message on submission
3. **Todo App** - A todo list with add and delete functionality

## 🛠️ Tech Stack

- **React 19** - Frontend framework
- **Vite** - Build tool and development server
- **Vitest** - Testing framework
- **React Testing Library** - Testing utilities for React components
- **@testing-library/user-event** - User interaction simulation
- **@testing-library/jest-dom** - Custom Jest matchers

## 📁 Project Structure

```
src/
├── components/
│   ├── Counter.jsx          # Counter component
│   ├── Counter.css         # Counter styles
│   ├── LoginForm.jsx       # Login form component
│   ├── LoginForm.css       # Login form styles
│   ├── TodoApp.jsx         # Todo app component
│   └── TodoApp.css         # Todo app styles
├── test/
│   ├── setup.js           # Test setup configuration
│   ├── App.test.jsx       # Main app tests
│   ├── Counter.test.jsx   # Counter component tests
│   ├── LoginForm.test.jsx # Login form tests
│   └── TodoApp.test.jsx   # Todo app tests
├── App.jsx                # Main application component
├── App.css               # Main application styles
└── main.jsx              # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🧪 Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in watch mode:
```bash
npm run test
```

### Run tests once:
```bash
npm run test:run
```

### Run tests with UI:
```bash
npm run test:ui
```

## 📋 Component Details

### 1. Counter App
- **Features**: Increment/Decrement buttons, displays current count
- **Initial State**: Count starts at 0
- **Tests Cover**:
  - Rendering of heading and initial value
  - Increment functionality
  - Decrement functionality
  - Multiple increment/decrement operations

### 2. Login Form App
- **Features**: Email and password inputs, login button, welcome message
- **Functionality**: Shows "Welcome, [email]" after successful submission
- **Tests Cover**:
  - Form rendering
  - Input typing functionality
  - Form submission and welcome message display
  - Validation (empty fields)

### 3. Todo App
- **Features**: Add todos, display todo list, delete individual todos
- **Functionality**: Input field with Add button, todo list with delete buttons
- **Tests Cover**:
  - Input and button rendering
  - Adding todos to the list
  - Deleting todos from the list
  - Empty state handling
  - Multiple todo management

## 🔧 Test Configuration

The project uses Vitest with the following configuration:

- **Environment**: jsdom (for DOM simulation)
- **Setup Files**: Automatic import of jest-dom matchers
- **Global**: Test functions available globally
- **React Plugin**: Vite React plugin for JSX support

## 📊 Test Coverage

Each component has comprehensive test coverage including:

- **Rendering Tests**: Verify components render correctly
- **User Interaction Tests**: Test button clicks, form submissions, typing
- **State Management Tests**: Verify state changes work as expected
- **Edge Case Tests**: Handle empty inputs, multiple operations, etc.

## 🎨 Styling

Each component has its own CSS file with:
- Modern, clean design
- Responsive layout
- Hover effects and transitions
- Consistent color scheme
- Mobile-friendly styles

## 🔍 Key Testing Patterns Used

1. **Testing User Interactions**: Using `fireEvent` and `userEvent` for realistic user interactions
2. **Querying Elements**: Using `getByRole`, `getByTestId`, `queryBy*` methods appropriately
3. **Assertions**: Using jest-dom matchers like `toBeInTheDocument`, `toHaveTextContent`
4. **Async Testing**: Proper handling of async user interactions with `userEvent.setup()`
5. **Test Organization**: Descriptive test names and grouped test suites

## 🚀 Build and Deploy

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## 📚 Learning Objectives Achieved

✅ **Component Testing**: Learn to test different types of React components  
✅ **User Interaction Testing**: Test form inputs, button clicks, and state changes  
✅ **Rendering Tests**: Verify components render with correct content  
✅ **State Management Testing**: Test component state updates  
✅ **Integration Testing**: Test component interactions within the app  
✅ **Best Practices**: Implement testing best practices with RTL  

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new features
4. Ensure all tests pass
5. Submit a pull request

## 📝 License

This project is for educational purposes and is part of a React Testing Library learning assignment.+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
