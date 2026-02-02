# Hierarchical Combobox

A hierarchical multi-select combobox built with React, TypeScript, Tailwind CSS, and Storybook.

This component supports parent–child relationships, indeterminate states, and controlled selection behavior.

---

## Features

- Hierarchical tree structure with unlimited depth
- Multi-select with parent–child synchronization
- Indeterminate parent state
- Fully controlled component (`value` / `onChange`)
- Accessible roles (`combobox`, `listbox`)
- Recursive tree rendering
- Storybook integration for isolated testing

---

## Tech Stack

- React
- TypeScript (strict mode)
- Vite
- Storybook
- Tailwind CSS

---

## Architecture Overview

- **Combobox**  
  Handles open/close state, accessibility attributes, and acts as the context provider.

- **TreeNode**  
  Recursive presentational component responsible for rendering a node and its children.

- **State Management**  
  Selection state is controlled externally via props.  
  Parent state is derived from children (no duplicated state).

---

## Running the Project

Install dependencies:

```bash
npm install
npm run dev
npm run storybook