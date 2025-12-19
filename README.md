
Component Hierarchy

App
 ├── TaskInput
 └── TaskList
      └── TaskItem


State & Data Flow

App.tsx holds the main tasks state using useState.
TaskInput sends new task text to App via a typed callback prop.
TaskList receives the tasks array as props and renders the list.
TaskItem receives a single task and a delete handler via props.

All state updates are handled in App using setter functions without mutating state.

Run Project

bash
npm install
npm run dev

