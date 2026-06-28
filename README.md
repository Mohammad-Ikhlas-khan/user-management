# UserHub — User Management Dashboard

A responsive single-page application for viewing, adding, editing, and deleting users via the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) REST API. Built with **React** and **Tailwind CSS**.

---

## Features

- **View** all users in a sortable, paginated table
- **Add** users via a validated modal form
- **Edit** existing users with pre-filled fields
- **Delete** users with a confirmation step
- **Search** across name, email, department, and ID in real time
- **Filter popup** by first name, last name, email, and department
- **Sort** by any column (ascending / descending)
- **Pagination** with 5 / 10 / 25 / 50 / 100 rows per page
- **Toast notifications** for success and error feedback

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Styling | Tailwind CSS v3 |
| HTTP | Fetch API (native) |
| API | JSONPlaceholder `/users` |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm or yarn

### 1. Clone Repository

```bash
git clone https://github.com/Mohammad-Ikhlas-khan/user-management.git
cd user-management
```


### 2. Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Project Structure

```
src/
├── components/
│   ├── Form.jsx
│   └── User.jsx
├── pages/
|   ├── AddUser.jsx
|   ├── EditUser.jsx
│   └── Users.jsx    
├── App.css
├── main.jsx 
└── App.jsx
```

---

## Assumptions

1. **Departments** — JSONPlaceholder's `/users` endpoint has no department field. Departments are assigned deterministically from the user's ID using a fixed list (`Engineering`, `Marketing`, `Sales`, `HR`, `Finance`, `Design`, `Operations`) and stored in local state.
2. **POST response ID** — JSONPlaceholder always returns `{ id: 11 }` for POST requests. New users are assigned `Date.now()` as a unique local ID to avoid collisions in the list.
3. **Persistence** — JSONPlaceholder simulates API success but does not persist data. The mutations (add, delete) are reflected in local React state for the duration of the session only.
4. **Authentication** — No auth is implemented; this is a frontend-only demo against a public mock API.

---

## API Reference

All requests target `https://jsonplaceholder.typicode.com/users`.

| Operation | Method | Endpoint |
|---|---|---|
| List users | `GET` | `/users` |
| Add user | `POST` | `/users` |
| Edit user | `PUT` | `/users/:id` |
| Delete user | `DELETE` | `/users/:id` |

---

## Challenges & Reflections

### Challenges

- **No real department data** — JSONPlaceholder's user schema doesn't include a department field, requiring a synthetic mapping. In a real app this would come from the API or a separate `/departments` endpoint.
- **POST ID collision** — The mock API always returns `id: 11`, so using the API response ID would break list keying. Working around this with `Date.now()` is fine for a demo but wouldn't be acceptable in production.

### Given More Time

- **React Query or SWR** — Replace manual `useEffect` data fetching with a dedicated data-fetching library for caching, background refetch, and automatic error retry.
- **Unit & integration tests** — Add Vitest + React Testing Library coverage for form validation, CRUD flows, and pagination logic.
- **Real backend** — Replace JSONPlaceholder with an actual REST  API with authentication, role-based access, and real persistence.
- **Bulk actions** — Checkbox selection for bulk delete or bulk department assignment.
