# Task Board Application

A fully functional Task Board application with static login flow, drag-and-drop functionality, and comprehensive state management built with React, TypeScript, and Tailwind CSS.

## Features

### Authentication
- **Static Login Flow**: Hardcoded credentials for demo purposes
  - Email: `intern@demo.com`
  - Password: `intern123`
- **Remember Me**: Persists login session using localStorage
- **Protected Routes**: Unauthorized users are redirected to login page
- **Logout**: Clear authentication state and redirect to login

### Task Management
- **Fixed Columns**: Todo, Doing, Done
- **Task Properties**:
  - Title (required)
  - Description (optional)
  - Priority (Low, Medium, High)
  - Due Date (optional)
  - Tags (multiple, optional)
  - Created At (auto-generated)
  - Status (auto-set based on column)

### CRUD Operations
- **Create**: Add new tasks via dialog or column + button
- **Read**: View all tasks organized by status
- **Update**: Edit task details via dropdown menu
- **Delete**: Remove tasks with confirmation dialog

### Drag & Drop
- Drag tasks between columns (Todo → Doing → Done)
- Visual feedback during drag operations
- Automatic status update on drop

### Search, Filter, Sort
- **Search**: Find tasks by title (case-insensitive)
- **Filter**: Filter by priority (All, Low, Medium, High)
- **Sort**: Sort by due date (None, Earliest First, Latest First)
  - Tasks without due dates appear last

### Activity Log
- Real-time tracking of all actions:
  - Task created
  - Task edited
  - Task moved (with from/to details)
  - Task deleted
- Timestamps with relative time display
- Scrollable history (last 50 activities)

### Data Persistence
- **localStorage**: All data persists across browser refreshes
- **Error Handling**: Gracefully handles missing or corrupted data
- **Reset Board**: Clear all tasks and activities with confirmation

## Tech Stack

- **Framework**: React 18.3.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Routing**: React Router 7
- **Drag & Drop**: react-dnd with HTML5 backend
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Form Handling**: React Hook Form
- **Testing**: Vitest + React Testing Library
- **Build Tool**: Vite

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/              # Reusable UI components (Radix + Tailwind)
│   │   ├── ActivityLog.tsx  # Activity tracking display
│   │   ├── Header.tsx       # App header with logout and reset
│   │   ├── LoginPage.tsx    # Authentication form
│   │   ├── TaskBoard.tsx    # Main board with search/filter/sort
│   │   ├── TaskCard.tsx     # Individual task card with drag
│   │   ├── TaskColumn.tsx   # Column with drop zone
│   │   └── TaskDialog.tsx   # Create/Edit task dialog
│   ├── context/
│   │   ├── AuthContext.tsx  # Authentication state management
│   │   └── TaskContext.tsx  # Task and activity state management
│   ├── types/
│   │   └── task.ts          # TypeScript type definitions
│   ├── utils/
│   │   └── storage.ts       # localStorage utilities
│   └── App.tsx              # Main app with routing
├── test/
│   ├── auth.test.tsx        # Authentication tests
│   ├── storage.test.ts      # Storage utility tests
│   ├── task-context.test.tsx # Task context tests
│   └── setup.ts             # Test configuration
└── styles/
    ├── index.css
    ├── tailwind.css
    ├── theme.css
    └── fonts.css
```

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or pnpm package manager

### Installation

1. **Extract the ZIP file** to your desired location

2. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open browser**:
   Navigate to `http://localhost:5173` (or the port shown in terminal)

5. **Login**:
   - Email: `intern@demo.com`
   - Password: `intern123`

### Build for Production

```bash
npm run build
# or
pnpm build
```

The built files will be in the `dist/` directory.

### Run Tests

```bash
npm test
# or
pnpm test
```

To run tests with coverage:
```bash
npm test -- --coverage
```

## Testing

The application includes comprehensive tests covering:

1. **Authentication Tests** (`auth.test.tsx`)
   - Initial state verification
   - Login with correct credentials
   - Logout functionality

2. **Storage Tests** (`storage.test.ts`)
   - Save and retrieve tasks
   - Save and retrieve activities
   - Handle missing data gracefully
   - Reset board functionality

3. **Task Context Tests** (`task-context.test.tsx`)
   - Add new tasks
   - Update existing tasks
   - Delete tasks

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run with coverage
npm test -- --coverage
```

## State Management Approach

### Context-Based Architecture

The application uses React Context API for state management with two primary contexts:

1. **AuthContext**
   - Manages authentication state
   - Handles login/logout logic
   - Persists "Remember Me" preference
   - Provides authentication status to protected routes

2. **TaskContext**
   - Manages all tasks and activities
   - Provides CRUD operations
   - Handles drag-and-drop state updates
   - Automatically logs all activities
   - Persists to localStorage on every change

### Why Context API?

- **Simplicity**: No external dependencies for state management
- **Suitable Scale**: Perfect for this application's complexity
- **Type Safety**: Full TypeScript support
- **Performance**: Minimal re-renders with proper provider structure

## Key Implementation Details

### Form Validation
- Title is required (validated on submit)
- Real-time error messages
- Prevents submission with invalid data

### Drag & Drop Implementation
- Uses `react-dnd` for smooth drag-and-drop
- Visual feedback (opacity change during drag)
- Drop zones highlight on hover
- Prevents unnecessary updates (checks if status changed)

### Data Persistence
- All state changes automatically sync to localStorage
- On mount, data is loaded from localStorage
- Error handling prevents app crashes on corrupted data
- Reset functionality clears all data

### Activity Tracking
- Every CRUD operation generates an activity log
- Activities include timestamp and action details
- Limited to last 50 activities for performance
- Relative time display (e.g., "5m ago", "2h ago")

### Component Reusability
- All UI components are built with Radix UI primitives
- Consistent styling through Tailwind CSS
- Shared components in `/components/ui/`
- Props-based customization

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Known Limitations

1. **No Backend**: All data is stored in localStorage
   - Data is device-specific
   - No synchronization across devices
   - Data can be cleared by browser settings

2. **Static Authentication**: Hardcoded credentials
   - Not suitable for production use
   - No password encryption
   - Single user system

3. **Storage Limits**: localStorage has ~5-10MB limit
   - Suitable for hundreds of tasks
   - May need IndexedDB for larger datasets

## Future Enhancements

- Backend integration with real authentication
- Multi-user support with user-specific boards
- Real-time collaboration
- File attachments on tasks
- Subtasks and checklists
- Board customization (custom columns, colors)
- Export/import functionality
- Mobile app version
- Dark mode theme

## License

This is a demo project for educational purposes.

## Contact

For questions or issues, please refer to the project documentation or submit an issue in the repository.

---

**Demo Credentials**  
Email: `intern@demo.com`  
Password: `intern123`
