# 📝 Todo App (React)

A simple Todo application built with **React**.
Users can add tasks, mark them as completed, edit existing tasks, and delete tasks.

---

## 🚀 Features

* ➕ Add new tasks
* ✏️ Edit existing tasks
* ✔️ Mark tasks as completed / Undo
* 🗑️ Delete tasks
* 🎨 Simple and clean UI
* ⚛️ Built using React functional components & `useState`

---

## 📦 Tech Stack

* **React** (JavaScript)
* **CSS** for basic styling

---

## 📁 Project Setup

### 1. Clone or create project

If using Create React App:

```bash
npx create-react-app todos-app
cd todos-app
```

### 2. Start development server

```bash
npm start
```

---

## 📂 Folder Structure

```
src/
├── App.js
├── App.css
└── index.js
```

---

## 🧠 How It Works

### State Variables

* `input` → stores the current text in the input box
* `todos` → stores the list of all todos
* `editIndex` → identifies which todo is being edited

### Main Functions

* `addTodo()` → Adds or updates a task
* `editTodo(index)` → Loads task text into input for editing
* `deleteTodo(index)` → Removes a task
* `toggleCompleted(index)` → Marks a task as completed/undo

---

## 🖥️ UI Overview

* Input box to enter task
* Add/Update button
* List of tasks displayed below
* Each task has:

  * **Mark Completed**
  * **Edit**
  * **Delete**

Completed tasks appear with:

* Line-through text
* Grey color

---

## 🏁 Conclusion

This project helps understand:

* React hooks (`useState`)
* Handling arrays in React
* Updating UI dynamically
* Basic component structure

A perfect beginner-level project to build React confidence!

