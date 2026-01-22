# Todo List Application

A modern, feature-rich task management application built with **React 19** and **Vite**. This application demonstrates core React concepts including component composition, state management with hooks, local storage persistence, and responsive design.

## Features

✅ **Add Tasks** - Create new tasks with descriptive text  
✅ **Toggle Completion** - Mark tasks as complete or incomplete  
✅ **Edit Tasks** - Modify task descriptions  
✅ **Delete Tasks** - Remove individual tasks  
✅ **Filter Tasks** - View All, Active, or Completed tasks  
✅ **Task Counter** - See how many active tasks remain  
✅ **Clear Completed** - Bulk delete all completed tasks  
✅ **Local Storage** - Persist tasks between browser sessions  
✅ **Responsive Design** - Works seamlessly on desktop and mobile  

## Tech Stack

- **React 19** - UI library with functional components
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with CSS custom properties
- **LocalStorage API** - Client-side data persistence

## Project Structure

```
src/
├── components/
│   ├── TaskInput.jsx      # Form component for adding tasks
│   ├── FilterButtons.jsx  # Filter toggle buttons
│   ├── TaskList.jsx       # Container for task items
│   └── TaskItem.jsx       # Individual task component
├── App.jsx                # Main component managing app state
├── App.css                # Application styles
├── index.css              # Global styles
└── main.jsx               # Entry point
```

## Component Architecture

### App.jsx (Main Component)
- **Responsibility**: Manages global state (tasks array, current filter)
- **Handles**: LocalStorage persistence, state initialization, and all CRUD operations
- **Provides**: State and callback functions to child components

### TaskInput.jsx
- **Responsibility**: Captures user input for new tasks
- **Features**: Form submission, input validation, auto-focus
- **Props**: `onAddTask` callback function

### FilterButtons.jsx
- **Responsibility**: Displays and manages filter options
- **Features**: Active state styling for current filter
- **Props**: `currentFilter` (current filter state), `onFilterChange` (callback)

### TaskList.jsx
- **Responsibility**: Renders collection of tasks with empty state
- **Features**: Displays appropriate message when no tasks match filter
- **Props**: Array of filtered tasks and callback functions

### TaskItem.jsx
- **Responsibility**: Renders individual task with interactive features
- **Features**: Edit mode toggle, completion checkbox, delete button, keyboard shortcuts
- **Props**: Task object, toggle/edit/delete callbacks
- **Keyboard Support**: Enter to save, Escape to cancel edit

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone or download the project**
   ```bash
   cd todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the URL shown in terminal)

### Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

## Usage

1. **Add a Task**: Type in the input field and click "Add Task" or press Enter
2. **Complete a Task**: Check the checkbox next to a task
3. **Edit a Task**: Click the Edit button and modify the text (disabled for completed tasks)
4. **Delete a Task**: Click the Delete button
5. **Filter Tasks**: Use the filter buttons to view All, Active, or Completed tasks
6. **Clear Completed**: Click "Clear Completed" to remove all finished tasks at once

## Data Persistence

The application automatically saves all tasks to the browser's `localStorage` when:
- A task is added, edited, or deleted
- A task's completion status is toggled

Tasks are automatically loaded from `localStorage` when the application starts.

## Key Implementation Details

### State Management
- Uses React's `useState` hook for managing tasks and filter state
- `useEffect` hook for localStorage synchronization
- Props flow downward; events flow upward (one-way data binding)

### Task ID Generation
- Unique IDs generated using `Date.now()` timestamp
- Alternative: Could use UUID library for production apps

### LocalStorage Handling
- Tasks stored as JSON string: `localStorage.setItem('tasks', JSON.stringify(tasks))`
- Parsed on load: `JSON.parse(localStorage.getItem('tasks'))`
- Error handling included for parsing failures

### Filtering Logic
- Simple array filtering based on completion status
- No external state management library required

## Styling Features

- **CSS Custom Properties (Variables)** for consistent theming
- **Flexbox layout** for responsive design
- **Smooth transitions** for interactive feedback
- **Mobile-responsive** breakpoint at 480px
- **Accessibility features**: Proper form labels, ARIA attributes, keyboard support

## Known Limitations & Future Enhancements

### Current Limitations
- Tasks are stored locally in each browser (not synced across devices)
- No user authentication
- No task categories or priority levels
- No due dates or reminders
- Edit button disabled for completed tasks (design choice)

### Potential Enhancements
- Backend API integration for cloud synchronization
- Task categories and tags
- Due dates and recurring tasks
- Dark mode toggle
- Drag-and-drop reordering
- Task search functionality
- Unit tests with Vitest and React Testing Library
- Keyboard shortcuts for power users (e.g., Ctrl+N for new task)

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires LocalStorage support
- Requires ES6+ JavaScript support

## Code Quality

✓ No React console warnings or errors  
✓ Semantic HTML structure  
✓ Consistent naming conventions  
✓ DRY principle followed  
✓ Proper error handling  
✓ Accessible form controls  

## Development Notes

- Built with functional components only (no class components)
- Follows React hooks best practices
- Component composition promotes code reusability
- CSS is modular and maintainable with custom properties

## License

This project is open source and available under the MIT License.

## Author

Created as a comprehensive React learning project demonstrating modern React development practices.
