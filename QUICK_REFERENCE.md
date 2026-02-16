# Quick Reference Guide

A quick reference for common tasks and features in the Task Board application.

## Login

**Credentials**:
```
Email: intern@demo.com
Password: intern123
```

**Remember Me**: Check the box to stay logged in across browser sessions.

## Creating Tasks

### Method 1: Using Column Button
1. Click the **+** button in any column header
2. Fill in task details
3. Click **Create Task**

### Method 2: Quick Add
- Click + in Todo, Doing, or Done column
- Task is automatically assigned to that column

## Editing Tasks

1. Click the **⋮** (three dots) on any task card
2. Select **Edit**
3. Modify task details
4. Click **Update Task**

## Deleting Tasks

1. Click the **⋮** (three dots) on any task card
2. Select **Delete**
3. Confirm deletion in the dialog

## Moving Tasks Between Columns

### Drag & Drop
1. Click and hold any task card
2. Drag to the desired column
3. Release to drop

### Visual Feedback
- Card becomes slightly transparent while dragging
- Target column highlights on hover

## Searching Tasks

**Location**: Top search bar

**How to Use**:
- Type any text to search task titles
- Search is case-insensitive
- Results update in real-time

**Example**:
```
Search: "design"
Results: Shows all tasks with "design" in the title
```

## Filtering Tasks

**Location**: Filter dropdown in toolbar

**Options**:
- All Priorities (default)
- Low
- Medium
- High

**Effect**: Only tasks matching the selected priority are shown

## Sorting Tasks

**Location**: Sort dropdown in toolbar

**Options**:
- No Sorting (default)
- Earliest First (ascending)
- Latest First (descending)

**Behavior**: 
- Tasks without due dates always appear last
- Sorting applies to all columns

## Combining Search, Filter, Sort

You can use all three simultaneously:

**Example**:
```
Search: "bug"
Filter: High priority
Sort: Earliest First

Result: Shows high-priority bug tasks, 
        ordered by due date (soonest first)
```

## Viewing Activity Log

**Location**: Right sidebar

**Shows**:
- Last 50 activities
- Task created, edited, moved, deleted
- Relative timestamps (e.g., "5m ago")

**Icons**:
- 🟢 Green Plus = Created
- 🔵 Blue Pencil = Edited
- 🟣 Purple Arrow = Moved
- 🔴 Red Trash = Deleted

## Resetting the Board

1. Click **Reset Board** in the header
2. Confirm the action
3. All tasks and activities are cleared

⚠️ **Warning**: This action cannot be undone!

## Task Properties

### Title
- **Required**: Yes
- **Format**: Any text
- **Validation**: Cannot be empty

### Description
- **Required**: No
- **Format**: Multi-line text
- **Use**: Add detailed task information

### Priority
- **Required**: Yes (defaults to Medium)
- **Options**: Low, Medium, High
- **Visual**: Color-coded badges
  - 🔵 Blue = Low
  - 🟡 Yellow = Medium
  - 🔴 Red = High

### Due Date
- **Required**: No
- **Format**: Date picker (YYYY-MM-DD)
- **Display**: Shows as "Month Day, Year"

### Tags
- **Required**: No
- **Format**: Text labels
- **How to Add**:
  1. Type tag name
  2. Press Enter or click Add
  3. Repeat for multiple tags

### Status
- **Auto-set**: Based on column
- **Options**: Todo, Doing, Done
- **Cannot be edited directly**: Use drag & drop

### Created At
- **Auto-set**: When task is created
- **Format**: ISO timestamp
- **Not visible**: Used for tracking only

## Keyboard Shortcuts

### General
- **Tab**: Navigate between elements
- **Enter**: Submit forms, open dialogs
- **Esc**: Close dialogs

### Forms
- **Tab**: Move to next field
- **Shift + Tab**: Move to previous field
- **Enter**: Submit form (when not in textarea)

### Tags
- **Enter**: Add tag in tag input field

## Tips & Tricks

### 1. Quick Task Creation
Create tasks directly in the column you want them in by clicking the + button in the column header.

### 2. Batch Operations
- Create multiple tasks quickly by keeping the dialog open
- Use tags to categorize related tasks

### 3. Visual Organization
- Use priority colors to spot important tasks
- Add due dates for time-sensitive tasks
- Use tags for categories (e.g., "bug", "feature", "urgent")

### 4. Search Power
- Search works across all columns
- Partial matches work (e.g., "des" matches "design")
- Clear search to see all tasks again

### 5. Activity Tracking
- Check activity log to see recent changes
- Useful for remembering what you did
- Shows move details (from → to)

## Common Workflows

### Daily Task Review
1. Check "Doing" column for in-progress tasks
2. Review "Done" column for completed work
3. Move items from "Todo" to "Doing"
4. Update priorities as needed

### Bug Tracking
1. Create task with "bug" tag
2. Set priority to High
3. Add due date for deadline
4. Move through columns as you fix

### Feature Planning
1. Create tasks in "Todo" column
2. Add detailed descriptions
3. Use tags like "frontend", "backend"
4. Set priorities based on importance

### Sprint Management
1. Filter by high priority for current sprint
2. Sort by due date to see deadlines
3. Move completed items to "Done"
4. Review activity log for progress

## Data Persistence

### What's Saved
- ✅ All tasks
- ✅ Activity log (last 50)
- ✅ Login state (if "Remember Me" checked)

### What's Not Saved
- ❌ Search queries
- ❌ Filter settings
- ❌ Sort preferences

### When Data is Saved
- Automatically after every change
- No manual save needed
- Works offline (localStorage)

### Clearing Data
- **Logout**: Clears login state only
- **Reset Board**: Clears all tasks and activities
- **Browser Clear**: Clears everything (localStorage)

## Browser Compatibility

### Fully Supported
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Features That May Not Work
- ❌ Internet Explorer (not supported)
- ⚠️ Older browsers (drag & drop may fail)

### Mobile Browsers
- Touch events supported
- Drag & drop works on mobile
- Responsive design adapts to screen size

## Troubleshooting

### Tasks Not Saving
1. Check browser localStorage settings
2. Disable incognito/private mode
3. Clear browser cache and retry

### Drag & Drop Not Working
1. Try a modern browser
2. Disable browser extensions
3. Check console for errors

### Login Not Working
1. Verify credentials: intern@demo.com / intern123
2. Clear localStorage
3. Refresh page and retry

### Search Not Finding Tasks
1. Check spelling
2. Search is title-only (not description)
3. Clear filters to see all tasks

## Limits & Constraints

### Storage Limits
- **Maximum Tasks**: ~1000-2000 (depending on task size)
- **Maximum Activities**: 50 (older entries auto-deleted)
- **localStorage Limit**: ~5-10MB total

### Performance Considerations
- 100+ tasks: No issues
- 500+ tasks: May slow down
- 1000+ tasks: Consider pagination

### Browser Tab Behavior
- Multiple tabs: Each maintains separate state
- Changes in one tab don't sync to others
- Refresh to see latest data

## Getting Help

### Documentation
- **README.md**: Full project documentation
- **SETUP_GUIDE.md**: Setup and deployment guide
- **TECHNICAL_DECISIONS.md**: Architecture details

### Debug Information
1. Open browser console (F12)
2. Check for errors
3. Verify localStorage has data

---

**Last Updated**: 2026-02-15
