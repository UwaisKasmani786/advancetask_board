# Technical Decisions & Architecture

This document explains the key technical decisions, architectural choices, and engineering approaches used in the Task Board application.

## Architecture Overview

### State Management: React Context API

**Decision**: Use React Context API instead of Redux or other state management libraries.

**Rationale**:
- **Simplicity**: No external dependencies needed for state management
- **Appropriate Scale**: Application complexity doesn't warrant Redux
- **Type Safety**: Full TypeScript support with minimal boilerplate
- **Performance**: Proper context splitting (Auth vs Tasks) prevents unnecessary re-renders
- **Learning Curve**: Easier for new developers to understand

**Implementation**:
```typescript
// Two separate contexts to avoid unnecessary re-renders
- AuthContext: Authentication state only
- TaskContext: Tasks and activities with CRUD operations
```

### Persistence: localStorage

**Decision**: Use localStorage instead of IndexedDB.

**Rationale**:
- **Simplicity**: Synchronous API, easier to use
- **Sufficient**: 5-10MB limit is adequate for hundreds of tasks
- **Browser Support**: Universal browser support
- **Error Handling**: Graceful degradation with try-catch blocks
- **No Dependencies**: Native browser API

**Limitations Considered**:
- Size limit (~5-10MB)
- Synchronous operations
- String-only storage (requires JSON serialization)

**Trade-off**: Chose simplicity over advanced features since the application doesn't require:
- Large dataset storage
- Offline sync capabilities
- Complex queries
- Concurrent access

### Routing: React Router 7

**Decision**: Use React Router for client-side routing.

**Rationale**:
- **Protected Routes**: Easy implementation of authentication guards
- **Navigation**: Seamless SPA experience
- **URL Management**: Clean URLs without hash routing
- **Redirects**: Automatic redirects based on auth state

**Route Structure**:
```
/login    - Public route (redirects to / if authenticated)
/         - Protected route (redirects to /login if not authenticated)
/*        - Catch-all redirects to /
```

### Drag & Drop: react-dnd

**Decision**: Use react-dnd over native HTML5 Drag & Drop API.

**Rationale**:
- **React Integration**: Designed specifically for React
- **Flexibility**: Easy to customize drag behavior
- **Touch Support**: Works on mobile devices (with touch backend)
- **Type Safety**: Full TypeScript support
- **Visual Feedback**: Easy to implement drag preview and drop indicators

**Alternative Considered**: react-beautiful-dnd
- **Why Not**: More opinionated, heavier, and react-dnd is more flexible for our needs

### UI Components: Radix UI + Tailwind CSS

**Decision**: Use Radix UI primitives with Tailwind CSS styling.

**Rationale**:
- **Accessibility**: Radix UI provides WAI-ARIA compliant components
- **Headless**: Full control over styling with Tailwind
- **Keyboard Navigation**: Built-in keyboard support
- **Type Safety**: Excellent TypeScript support
- **Customization**: Easy to theme and customize

**Component Library**:
- Dialog, AlertDialog, DropdownMenu, Select, etc.
- All accessible, keyboard-navigable, and screen-reader friendly

### Form Handling: React Hook Form

**Decision**: Use React Hook Form for form management.

**Rationale**:
- **Performance**: Minimal re-renders (uncontrolled components)
- **Validation**: Built-in validation with custom rules
- **Developer Experience**: Simple API, less boilerplate
- **Bundle Size**: Lightweight compared to alternatives
- **TypeScript**: Full type safety

**Form Validation Strategy**:
- Required fields validated on submit
- Real-time error messages
- Prevents submission with invalid data

### Testing: Vitest + React Testing Library

**Decision**: Use Vitest instead of Jest.

**Rationale**:
- **Vite Integration**: Native support for Vite build tool
- **Speed**: Faster test execution with ES modules
- **API Compatibility**: Jest-compatible API for easy migration
- **Modern**: Built for modern JavaScript ecosystem

**Testing Approach**:
```
Unit Tests: Context logic, utility functions
Integration Tests: Component interactions
```

**Coverage Goals**:
- Core authentication flow
- Data persistence
- Task CRUD operations

## Component Architecture

### Component Structure

**Pattern**: Container/Presentational Components

```
TaskBoard (Container)
  ├── TaskColumn (Container)
  │   ├── TaskCard (Presentational + Logic)
  │   └── TaskDialog (Form Component)
  └── ActivityLog (Presentational)
```

**Benefits**:
- Clear separation of concerns
- Reusable presentational components
- Easier to test
- Better code organization

### State Co-location

**Principle**: Keep state as close to where it's used as possible.

**Implementation**:
- Global state: Auth, Tasks (needed across components)
- Local state: Dialog open/close, form inputs
- Derived state: Filtered/sorted tasks (useMemo)

### Prop Drilling Solution

**Problem**: Passing props through multiple layers.

**Solution**: Context API for global state, props for local state.

**Benefits**:
- No prop drilling for global state
- Explicit props for component-specific data
- Easy to trace data flow

## Performance Optimizations

### 1. Memoization

```typescript
// Expensive computations memoized
const filteredAndSortedTasks = useMemo(() => {
  // Filter and sort logic
}, [tasks, searchQuery, filterPriority, sortByDueDate]);
```

**Benefits**:
- Prevents unnecessary recalculations
- Optimizes render performance

### 2. Lazy State Updates

```typescript
// Batch state updates
setTasks(prev => [...prev, newTask]);
```

**Benefits**:
- Prevents race conditions
- More predictable state updates

### 3. Activity Log Limit

```typescript
// Keep only last 50 activities
setActivities(prev => [activity, ...prev].slice(0, 50));
```

**Benefits**:
- Prevents memory bloat
- Maintains performance with long usage

### 4. Conditional Rendering

```typescript
// Only render when needed
{tasks.length === 0 && <EmptyState />}
```

**Benefits**:
- Reduces DOM nodes
- Improves render performance

## Data Flow

### Task Creation Flow

```
User Input → TaskDialog
  ↓
Form Validation
  ↓
TaskContext.addTask()
  ↓
Generate ID & Timestamp
  ↓
Update State → localStorage
  ↓
Log Activity
  ↓
Re-render Components
```

### Drag & Drop Flow

```
User Drags Task → TaskCard
  ↓
Drag Start (capture task data)
  ↓
Drop on Column → TaskColumn
  ↓
TaskContext.moveTask()
  ↓
Update Task Status
  ↓
localStorage Sync
  ↓
Log Activity
  ↓
Re-render Affected Columns
```

## Error Handling Strategy

### 1. localStorage Errors

```typescript
try {
  localStorage.setItem(key, value);
} catch (error) {
  console.error('Storage error:', error);
  // Graceful degradation: app continues to work in memory
}
```

### 2. Form Validation

```typescript
if (!title.trim()) {
  setErrors({ title: 'Title is required' });
  return; // Prevent submission
}
```

### 3. Missing Data

```typescript
// Always provide fallbacks
const tasks = data ? JSON.parse(data) : [];
```

## Security Considerations

### 1. Static Authentication

**Current Implementation**:
- Hardcoded credentials (demo only)
- No password encryption
- Client-side validation only

**Production Recommendations**:
- Backend authentication
- Password hashing (bcrypt)
- JWT tokens
- HTTPS only
- Rate limiting

### 2. XSS Prevention

**Mitigation**:
- React auto-escapes content
- No dangerouslySetInnerHTML usage
- User input sanitized

### 3. Data Validation

**Implementation**:
- Form validation on submit
- Type checking with TypeScript
- Required field enforcement

## Accessibility

### WCAG 2.1 Compliance

**Features Implemented**:
- ✅ Keyboard navigation (Tab, Enter, Esc)
- ✅ ARIA labels on interactive elements
- ✅ Focus management in dialogs
- ✅ Screen reader support
- ✅ Semantic HTML
- ✅ Color contrast ratios

**Components**:
- All Radix UI components are WCAG compliant
- Custom components follow accessibility best practices

## Code Quality Standards

### TypeScript

**Strict Mode**: Enabled for maximum type safety

**Benefits**:
- Catch errors at compile time
- Better IDE support
- Self-documenting code
- Easier refactoring

### Code Organization

**Principles**:
- Single Responsibility Principle
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple, Stupid)
- Consistent naming conventions

**File Structure**:
```
- Types in separate files
- Utilities in utils/
- Components in components/
- Context in context/
- Tests mirror source structure
```

## Build Optimizations

### Vite Configuration

**Features**:
- Code splitting
- Tree shaking
- CSS minification
- Asset optimization
- Fast HMR (Hot Module Replacement)

**Production Build**:
```bash
- Minified JavaScript
- Optimized CSS
- Compressed assets
- Source maps for debugging
```

## Browser Compatibility

### Target Browsers

```
- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
```

### Polyfills

**Not Required**: All features used have native browser support in target browsers.

**Features Used**:
- ES6+ (supported natively)
- localStorage (universal support)
- CSS Grid & Flexbox (modern browsers)

## Future Scalability

### What Would Change at Scale?

**If user base grows**:
1. Backend API (REST or GraphQL)
2. Real-time sync (WebSockets)
3. Database (PostgreSQL, MongoDB)
4. Authentication service (Auth0, Firebase)
5. State management (Consider Redux Toolkit)
6. Pagination (for large task lists)
7. Virtual scrolling (for performance)

**If features expand**:
1. Modular architecture (micro-frontends)
2. Shared component library
3. Advanced routing (nested routes)
4. Internationalization (i18n)
5. Theme system (dark mode, custom themes)

## Lessons Learned

### What Worked Well

1. **Context API**: Perfect for this scale
2. **TypeScript**: Caught many bugs early
3. **Radix UI**: Saved time on accessibility
4. **react-dnd**: Smooth drag-and-drop experience
5. **Vitest**: Fast and reliable tests

### What Could Be Improved

1. **Animation**: Could add more polish with Motion
2. **Optimistic Updates**: Could feel snappier
3. **Undo/Redo**: Would improve UX
4. **Keyboard Shortcuts**: Power user feature
5. **Mobile Optimization**: Touch gestures for drag

## Conclusion

This architecture balances:
- **Simplicity** vs. **Scalability**
- **Performance** vs. **Developer Experience**
- **Features** vs. **Bundle Size**

The result is a maintainable, testable, and performant application that meets all requirements while remaining easy to understand and extend.
