# 📝 Todo App (React + TypeScript + Context API)

A simple and elegant **Todo List** application built with **React**, **TypeScript**, and **Context API**.  
You can add, delete, and toggle tasks easily — all managed with clean state logic and modern UI styling.

---

##  Features

- Add new todos   
- Delete existing todos  
- Toggle task completion ✅ / ❌  
- Global state management using **Context API**  
- Fully typed with **TypeScript**  
- Styled with **Tailwind CSS**

---

##  Tech Stack

| Technology | Purpose |
|-------------|----------|
|  React | UI rendering |
|  Context API | State management |
|  Tailwind CSS | Styling |
|  TypeScript | Type safety |

---

## 📁 Project Structure

src/
├── components/
│ ├── Header.tsx
│ ├── Input.tsx
│ └── List.tsx
├── context/
│ └── TodoContext.tsx
├── App.tsx
└── main.tsx


---

## How It Works

All application logic is managed in TodoContext.tsx using React Context API.
| Function            | Description                       |
| ------------------- | --------------------------------- |
| `addTodo(value)`    | Adds a new todo item              |
| `removeTodo(id)`    | Removes a todo by its ID          |
| `statusChanger(id)` | Toggles a todo's completion state |

## Author

Developed with ❤️ by Jahan
