# React Course — Step-by-Step Implementation Guide

**Kusblaks Online Software Training Institute**
Day 1 → Day 18 · Project-based (you build the real **Kusblaks website** as you learn)

---

## How to use this guide

This is a **project-development guide**, not just theory. Every day you learn one concept and then apply it immediately to the actual Kusblaks website project.

- Read the **Concept**, then do the **Steps** in order.
- The **In this project** section points to the real file that implements the concept.
- Finish each day with the **Task** and tick the **Done when** checkbox.

> Tip: run `npm run dev` and keep the browser open next to your editor. Save a file and watch the page update instantly (this is called HMR — Hot Module Replacement).

---

## The project you will build

A multi-page React website for an online training institute with:

- Home page with a hero, featured courses and CTAs
- Courses page with **live search** (debounced)
- Course detail pages (`/course/:id`)
- Roadmaps, Projects, About, Why Us, Testimonials, Contact
- A **Contact form** with validation
- A simple auth system (login/logout) using **Context API**
- An **enrollment** feature using **Redux Toolkit**
- A **light gradient** background, animations, and responsive layouts

---

## Final project structure

```
kusblaksgrow/
├─ index.html                 # single HTML page, has <div id="root">
├─ package.json               # scripts + dependencies
├─ vite.config.js             # Vite + React + Tailwind plugins
└─ src/
   ├─ main.jsx                # React entry point (createRoot)
   ├─ App.jsx                 # renders the router
   ├─ index.css               # Tailwind import + theme variables
   ├─ routerdom/
   │  └─ Routerdom.jsx        # all routes (React Router)
   ├─ layout/
   │  └─ MainLayout.jsx       # shared Header + page + Footer shell
   ├─ components/
   │  ├─ header/Header.jsx
   │  ├─ footer/Footer.jsx
   │  ├─ courses/CourseCard.jsx
   │  ├─ session/Session.jsx  # home hero
   │  ├─ ui/SectionHeading.jsx
   │  └─ background/StarsBackground.jsx · BubbleCursor.jsx
   ├─ pages/
   │  ├─ Home.jsx · Courses.jsx · CourseDetail.jsx · Roadmaps.jsx
   │  ├─ Projects.jsx · About.jsx · WhyUs.jsx · Testimonials.jsx
   │  ├─ Contact.jsx · Privacy.jsx · Terms.jsx · Dashboard.jsx
   │  └─ dashboard/ (Student/StudentLogin/StudentSignup/Trainer…)
   ├─ context/AuthContext.jsx # Context API
   ├─ hooks/
   │  ├─ useFetch.js          # API integration
   │  ├─ useDebounce.js       # debounced value
   │  └─ useLocalStorage.js   # persist state
   ├─ store/
   │  ├─ store.js             # Redux store
   │  └─ enrollmentsSlice.js  # Redux slice
   └─ data/courses.js         # course data + helpers
```

---

## Prerequisites

1. Install **Node.js** (LTS) — https://nodejs.org
2. Install **VS Code** (recommended) + the **ESLint** and **Tailwind CSS IntelliSense** extensions.
3. Verify in a terminal:

```bash
node -v
npm -v
```

---

# Day 1 — React Introduction and Setup

### Concept
React is a JavaScript library for building user interfaces out of **components**. It uses a **virtual DOM** to update only what changed, and lets you build **Single Page Applications (SPA)** where the page never fully reloads.

### Steps
1. Create the project with Vite (fast, modern build tool):

```bash
npm create vite@latest kusblaksgrow -- --template react
cd kusblaksgrow
npm install
npm run dev
```

2. Understand the three key files:
   - `index.html` → contains `<div id="root"></div>` (the mount point).
   - `src/main.jsx` → finds `#root` and renders your app.
   - `src/App.jsx` → your first component.

3. Install the libraries this project uses:

```bash
npm install react-router-dom framer-motion lucide-react \
  @reduxjs/toolkit react-redux tailwindcss @tailwindcss/vite
```

### In this project
- [src/main.jsx](src/main.jsx) — entry point:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import { store } from './store/store'
import { AuthProvider } from './context/AuthContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Provider>
  </StrictMode>,
)
```

- [src/App.jsx](src/App.jsx) — renders the router.

### Task
Create the Vite app and change the default screen to show **"Welcome to Kusblaks"**.

- [ ] Project runs on `http://localhost:5173`

---

# Day 2 — JavaScript Fundamentals

### Concept
React is JavaScript. You must be fluent in: `let`/`const`, arrow functions, template literals, destructuring, spread/rest, array methods (`map`, `filter`, `find`, `reduce`, `some`), ES modules, and `async/await`.

### Steps
Practice each idea in a scratch file:

```js
// Arrow function + destructuring + template literal
const greet = ({ name }) => `Hello, ${name}!`;

// Array methods
const nums = [1, 2, 3, 4];
const doubled = nums.map((n) => n * 2);          // [2,4,6,8]
const evens = nums.filter((n) => n % 2 === 0);   // [2,4]
const found = nums.find((n) => n > 2);           // 3
const hasBig = nums.some((n) => n > 3);          // true

// Spread / rest
const a = [1, 2];
const b = [...a, 3];                              // [1,2,3]

// Promise / async
async function load() {
  const res = await fetch('/data.json');
  return res.json();
}
```

### In this project
- [src/data/courses.js](src/data/courses.js) — `export const courses = [...]`, arrow helpers, `.find()`.
- [src/store/enrollmentsSlice.js](src/store/enrollmentsSlice.js) — `.some()`, `.filter()`.
- [src/hooks/useFetch.js](src/hooks/useFetch.js) — `async/await`, `try/catch/finally`.

### Task
Take the `courses` array and log: the number of courses, the titles (`.map`), and the cheapest course (`.reduce`).

- [ ] You can use `map`, `filter`, `find` and `async/await` confidently

---

# Day 3 — JSX

### Concept
**JSX** lets you write HTML-like markup inside JavaScript. Rules: one parent element (or a fragment `<>...</>`), use `{}` for expressions, and `className` instead of `class`.

### Steps

```jsx
const title = 'React JS';
const Card = () => (
  <>
    <h3 className="text-xl font-bold">{title}</h3>
    <p>{2 + 2 === 4 ? 'Valid JSX' : 'Nope'}</p>
    {/* this is a JSX comment */}
  </>
);
```

### In this project
Every component is JSX. See [src/components/courses/CourseCard.jsx](src/components/courses/CourseCard.jsx) — it mixes static markup with `{course.title}`, `{course.price}`, etc.

### Task
Build a **static** JSX card for one course (title, price, description). No logic yet.

- [ ] You can embed expressions with `{}`

---

# Day 4 — Components

### Concept
A **component** is a reusable function that returns JSX. Keep **one component per file**, use **PascalCase** names, and `export default` it. Compose small components into big screens.

### Steps
Create `src/components/ui/SectionHeading.jsx`, `src/components/courses/CourseCard.jsx`, `src/components/header/Header.jsx`, `src/components/footer/Footer.jsx`, then place them inside pages.

### In this project
- [src/components/ui/SectionHeading.jsx](src/components/ui/SectionHeading.jsx) — a tiny reusable heading.
- [src/layout/MainLayout.jsx](src/layout/MainLayout.jsx) — composes `Header` + page content + `Footer`.
- [src/pages/Home.jsx](src/pages/Home.jsx) — composes `Session`, course grid, sections.

### Task
Create a `Badge` component and use it inside `CourseCard`.

- [ ] Your app is built from small, single-purpose components

---

# Day 5 — Props

### Concept
**Props** pass data from parent to child (read-only). Destructure them in the parameter list and give **defaults**. `children` is a special prop for wrapping content.

### Steps

```jsx
const SectionHeading = ({ eyebrow, title, subtitle, align = 'left', className = '' }) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && <span className="text-xs uppercase">{eyebrow}</span>}
      <h2 className="text-4xl font-bold">{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};
```

### In this project
- [src/components/ui/SectionHeading.jsx](src/components/ui/SectionHeading.jsx) — props + defaults.
- [src/components/courses/CourseCard.jsx](src/components/courses/CourseCard.jsx) — receives `course`, `index`, `isEnrolled`, `onEnroll`:

```jsx
<CourseCard
  key={course.id}
  course={course}
  index={idx}
  isEnrolled={isEnrolled(course.id)}
  onEnroll={handleEnroll}
/>
```

- [src/layout/MainLayout.jsx](src/layout/MainLayout.jsx) — renders `{children}` between header and footer.

### Task
Pass a `featured` prop to `Badge` and change its colour when true.

- [ ] You can pass data and callbacks via props

---

# Day 6 — Conditional Rendering

### Concept
Render different UI based on conditions using `if`/early return, the **ternary** `? :`, or **short-circuit** `&&`. Use `null` to render nothing.

### In this project
- [src/pages/Courses.jsx](src/pages/Courses.jsx) — list vs empty state:

```jsx
{filteredCourses.length > 0 ? (
  <div className="grid ...">{/* cards */}</div>
) : (
  <div>No courses found</div>
)}
```

- [src/components/header/Header.jsx](src/components/header/Header.jsx) — logged-in vs logged-out nav (`isAuthenticated ? ... : ...`).
- [src/pages/CourseDetail.jsx](src/pages/CourseDetail.jsx) — early return when a course is missing:

```jsx
if (!course) return <h1>Course Not Found</h1>;
```

- [src/components/courses/CourseCard.jsx](src/components/courses/CourseCard.jsx) — button label changes when enrolled.
- [src/pages/Testimonials.jsx](src/pages/Testimonials.jsx) — loading / error / empty / data states.

### Task
Show a "Best Value" badge on the course whose `badge` prop exists, using `&&`.

- [ ] You can switch UI with ternary, `&&`, and early returns

---

# Day 7 — Lists and Keys

### Concept
Use `.map()` to render arrays. Every item needs a stable, unique **`key`** (use an `id`, not the array index when possible) so React can track items efficiently.

### In this project
- [src/pages/Courses.jsx](src/pages/Courses.jsx):

```jsx
{filteredCourses.map((course, idx) => (
  <CourseCard key={course.id} course={course} index={idx} ... />
))}
```

- [src/pages/Home.jsx](src/pages/Home.jsx) — `featuredCourses.map(...)`.
- [src/components/header/Header.jsx](src/components/header/Header.jsx) — `navLinks.map(...)`.
- [src/components/session/Session.jsx](src/components/session/Session.jsx) — floating `techIcons.map(...)`.

### Task
Render the full course list from `courses` on a page. Confirm no key warnings in the console.

- [ ] Lists render with unique keys and no console warnings

---

# Day 8 — Event Handling

### Concept
React events are camelCase props: `onClick`, `onChange`, `onSubmit`, `onMouseEnter`. Pass a function (not a call). Use arrow functions to pass arguments.

### In this project
- [src/components/courses/CourseCard.jsx](src/components/courses/CourseCard.jsx) — `onClick={() => onEnroll?.(course)}`.
- [src/pages/Contact.jsx](src/pages/Contact.jsx) — `onChange={handleChange}` and `onSubmit={handleSubmit}`.
- [src/pages/Courses.jsx](src/pages/Courses.jsx) — search input:

```jsx
<input value={query} onChange={(e) => setQuery(e.target.value)} />
```

- [src/components/header/Header.jsx](src/components/header/Header.jsx) — `onClick={() => setMobileOpen(!mobileOpen)}`.

### Task
Add a "♥ Save" button to `CourseCard` that logs the course title on click.

- [ ] You can handle click, change and submit events

---

# Day 9 — useState

### Concept
`useState` adds reactive state to a component. Use the **updater form** `setX(prev => ...)` when the next value depends on the previous one. Use a **lazy initializer** `useState(() => ...)` for expensive/derived initial values.

### In this project
- [src/pages/Courses.jsx](src/pages/Courses.jsx) — `const [query, setQuery] = useState('')`.
- [src/pages/Contact.jsx](src/pages/Contact.jsx) — `form`, `errors`, `submitted`.
- [src/components/header/Header.jsx](src/components/header/Header.jsx) — `scrolled`, `mobileOpen`.
- [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx) — lazy init from auth:

```jsx
const [view, setView] = useState(() => (isAuthenticated && user) ? 'dashboard' : 'select');
```

### Task
Build a counter with Increment / Decrement / Reset using the updater form.

- [ ] You can store and update state, including objects and arrays

---

# Day 10 — Forms and Validation

### Concept
**Controlled components**: the input `value` comes from state and `onChange` writes back to state. Validate on submit, store errors in state, and show messages next to fields.

### In this project
- [src/pages/Contact.jsx](src/pages/Contact.jsx) — the complete pattern:

```jsx
const initialForm = { name: '', email: '', phone: '', message: '' };
const [form, setForm] = useState(initialForm);
const [errors, setErrors] = useState({});

const handleChange = (e) => {
  const { name, value } = e.target;
  setForm((prev) => ({ ...prev, [name]: value }));
  setErrors((prev) => ({ ...prev, [name]: undefined })); // clear error as they type
};

const validate = () => {
  const next = {};
  if (!form.name.trim()) next.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email.';
  if (!/^\d{10,15}$/.test(form.phone.replace(/[\s+-]/g, ''))) next.phone = 'Enter a valid phone.';
  if (!form.message.trim()) next.message = 'Please tell us what you need.';
  return next;
};

const handleSubmit = (e) => {
  e.preventDefault();
  const next = validate();
  setErrors(next);
  if (Object.keys(next).length > 0) return;   // stop if invalid
  // ...valid: open WhatsApp / send data
};
```

### Task
Recreate the contact form from scratch with the same 4 fields and validation.

- [ ] Form is fully controlled, validates, and shows per-field errors

---

# Day 11 — useEffect

### Concept
`useEffect` runs **side effects** after render. The dependency array controls when it re-runs; return a **cleanup** function to undo subscriptions/timers. Empty `[]` = run once on mount.

### In this project
- [src/components/header/Header.jsx](src/components/header/Header.jsx) — scroll listener with cleanup:

```jsx
useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 20);
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

- [src/hooks/useDebounce.js](src/hooks/useDebounce.js) — a timer that is cleared on every change.
- [src/hooks/useFetch.js](src/hooks/useFetch.js) — data fetching + `AbortController` cleanup.
- [src/hooks/useLocalStorage.js](src/hooks/useLocalStorage.js) — sync state to `localStorage`.

### Task
Log `"mounted"` on mount and `"unmounted"` in the cleanup.

- [ ] You understand deps arrays and cleanup

---

# Day 12 — API Integration

### Concept
Fetch data with the `fetch` API inside `useEffect` (or a custom hook). Always handle **loading**, **error**, and **success** states, and cancel the request on unmount with `AbortController`.

### In this project
- [src/hooks/useFetch.js](src/hooks/useFetch.js):

```js
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    if (!url) return undefined;
    const controller = new AbortController();
    let active = true;
    (async () => {
      setLoading(true); setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const json = await res.json();
        if (active) setData(json);
      } catch (err) {
        if (err.name !== 'AbortError' && active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; controller.abort(); };
  }, [url, reloadKey]);

  return { data, loading, error, retry };
};
```

- [src/pages/Testimonials.jsx](src/pages/Testimonials.jsx) — consumes it:

```jsx
const { data, loading, error, retry } = useFetch(`${import.meta.env.BASE_URL}data/testimonials.json`);
```

### Task
Use `useFetch` to load a public API (e.g. `https://api.github.com/users/lethavadlaLeelaKrishna/repos`) and render the repo names.

- [ ] You can fetch, show a spinner, handle errors, and retry

---

# Day 13 — useRef

### Concept
`useRef` gives you a **mutable box that does not trigger re-renders**. Use it for (1) DOM access and (2) storing values across renders.

### In this project
- [src/pages/Contact.jsx](src/pages/Contact.jsx) — auto-focus the first field:

```jsx
const nameInputRef = useRef(null);
useEffect(() => { nameInputRef.current?.focus(); }, []);
// ...
<input ref={nameInputRef} ... />
```

- [src/components/header/Header.jsx](src/components/header/Header.jsx) — close the mobile menu on outside click using `mobileMenuRef`.

### Task
Add a "Focus search" button on the Courses page that focuses the search input via a ref.

- [ ] You can access DOM nodes and persist values with refs

---

# Day 14 — Context API

### Concept
**Context** shares data (like the logged-in user) across the tree without prop drilling. Create a context, wrap the app in a **Provider**, and read it with a custom **`useContext`** hook.

### In this project
- [src/context/AuthContext.jsx](src/context/AuthContext.jsx):

```jsx
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('kusblaks_user', null);
  const login = useCallback((userData) => setUser(userData), [setUser]);
  const logout = useCallback(() => setUser(null), [setUser]);
  const value = { user, isAuthenticated: Boolean(user), login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (ctx === null) throw new Error('useAuth must be used inside an <AuthProvider>');
  return ctx;
};
```

- Provider is mounted in [src/main.jsx](src/main.jsx); consumed in [src/components/header/Header.jsx](src/components/header/Header.jsx) and [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx).

### Task
Build a `ThemeContext` with a light/dark toggle and read it in the header.

- [ ] You can create and consume context with a safe custom hook

---

# Day 15 — React Router

### Concept
**React Router** turns your app into an SPA. Use `BrowserRouter`, `Routes`, `Route`, and `Link`. Read URL params with `useParams`, navigate programmatically with `useNavigate`, and read the current path with `useLocation`. Lazy-load pages with `React.lazy` + `Suspense`.

### In this project
- [src/routerdom/Routerdom.jsx](src/routerdom/Routerdom.jsx):

```jsx
const Home = lazy(() => import('../pages/Home'));
// ...
<Router>
  <MainLayout>
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        {/* ... */}
      </Routes>
    </Suspense>
  </MainLayout>
</Router>
```

- [src/pages/CourseDetail.jsx](src/pages/CourseDetail.jsx) — `const { id } = useParams();`
- [src/components/header/Header.jsx](src/components/header/Header.jsx) — `useLocation()` for active links, `useNavigate()` after logout.
- [src/components/courses/CourseCard.jsx](src/components/courses/CourseCard.jsx) — `<Link to={`/course/${course.id}`}>`.

### Task
Add an `/roadmaps` route and link to it from the header.

- [ ] You can add routes, navigate, and read params

---

# Day 16 — Tailwind CSS

### Concept
**Tailwind** is a utility-first CSS framework — you style with classes in your JSX. Version 4 is configured through the Vite plugin, with a single `@import "tailwindcss";` and optional `@theme` tokens.

### Steps
1. Install and register the plugin in `vite.config.js`:

```js
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

2. In `src/index.css`, import Tailwind and define theme tokens:

```css
@import "tailwindcss";

:root {
  --ink: #0f172a;
  --ink-soft: #475569;
  --bg-gradient: linear-gradient(90deg, #EBF4F5 0%, #B5C6E0 100%);
  --btn-gradient: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
}

body {
  background: hsla(186, 33%, 94%, 1);
  background: linear-gradient(90deg, hsla(186, 33%, 94%, 1) 0%, hsla(216, 41%, 79%, 1) 100%);
  background: -moz-linear-gradient(90deg, hsla(186, 33%, 94%, 1) 0%, hsla(216, 41%, 79%, 1) 100%);
  background: -webkit-linear-gradient(90deg, hsla(186, 33%, 94%, 1) 0%, hsla(216, 41%, 79%, 1) 100%);
  background-attachment: fixed;
  color: var(--ink);
}
```

3. Use utilities with responsive prefixes in JSX:

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <h1 className="text-5xl md:text-6xl font-bold text-white">Heading</h1>
</div>
```

> Note: utility classes live in `@layer utilities`, so plain CSS written **after** them in the same file wins at equal specificity — that is how this project remaps the dark-themed text classes to dark-on-light for the new light background.

### In this project
- [src/index.css](src/index.css) — theme variables, gradient, and the override layer.
- Every component uses Tailwind utilities (see `bg-site`, `btn-gold`, `bubble-hover`).

### Task
Restyle the `Badge` component using only Tailwind classes, making it responsive.

- [ ] You can build responsive layouts with utility classes

---

# Day 17 — Custom and Advanced Hooks

### Concept
**Rules of Hooks**: call hooks only at the top level of components/custom hooks. Extract repeated logic into a **custom hook** (a function whose name starts with `use`). Optimise with `useMemo` (memoise values), `useCallback` (memoise functions), and `useRef`.

### In this project
- [src/hooks/useFetch.js](src/hooks/useFetch.js) — data fetching with `useCallback`.
- [src/hooks/useDebounce.js](src/hooks/useDebounce.js) — debounce a fast-changing value.
- [src/hooks/useLocalStorage.js](src/hooks/useLocalStorage.js) — persist state.
- [src/pages/Courses.jsx](src/pages/Courses.jsx) — `useDebounce` + `useMemo`:

```jsx
const [query, setQuery] = useState('');
const debouncedQuery = useDebounce(query, 300);

const filteredCourses = useMemo(() => {
  const term = debouncedQuery.trim().toLowerCase();
  if (!term) return courses;
  return courses.filter((c) =>
    c.title.toLowerCase().includes(term) ||
    c.desc.toLowerCase().includes(term) ||
    c.level.toLowerCase().includes(term)
  );
}, [debouncedQuery]);
```

### Task
Write your own `useToggle(initial)` hook returning `[value, toggle]` and use it for the mobile menu.

- [ ] You can extract and reuse logic in custom hooks

---

# Day 18 — Redux Toolkit

### Concept
**Redux Toolkit (RTK)** manages global state. You create a **slice** (state + reducers + actions), add it to the **store**, wrap the app in `<Provider>`, then read state with `useSelector` and change it with `useDispatch`.

### Steps
1. Create a slice:

```js
// src/store/enrollmentsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = { items: [] };

const enrollmentsSlice = createSlice({
  name: 'enrollments',
  initialState,
  reducers: {
    addEnrollment(state, action) {
      const exists = state.items.some((i) => i.id === action.payload.id);
      if (!exists) state.items.push(action.payload);   // Immer lets you "mutate" safely
    },
    removeEnrollment(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearEnrollments(state) { state.items = []; },
  },
});

export const { addEnrollment, removeEnrollment, clearEnrollments } = enrollmentsSlice.actions;
export const selectEnrollments = (state) => state.enrollments.items;
export const selectEnrollmentCount = (state) => state.enrollments.items.length;
export const selectIsEnrolled = (id) => (state) =>
  state.enrollments.items.some((i) => i.id === id);

export default enrollmentsSlice.reducer;
```

2. Create the store:

```js
// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import enrollmentsReducer from './enrollmentsSlice';

export const store = configureStore({ reducer: { enrollments: enrollmentsReducer } });
export default store;
```

3. Provide it in `main.jsx` (see Day 1), then use it:

```jsx
// src/pages/Courses.jsx
const dispatch = useDispatch();
const enrollments = useSelector(selectEnrollments);
const handleEnroll = (course) =>
  dispatch(addEnrollment({ id: course.id, title: course.title, price: course.price }));
```

```jsx
// src/components/header/Header.jsx — show the live enrollment count
const enrollmentCount = useSelector(selectEnrollmentCount);
{enrollmentCount > 0 && <Link to="/dashboard">{enrollmentCount}</Link>}
```

### Task
Add an "Unenroll" button that dispatches `removeEnrollment(course.id)`.

- [ ] You can add a slice, dispatch actions, and read state

---

# Project Implementation — Putting It All Together

Build the site in this order (each step reuses the day you just learned):

| Step | Build | Uses Day |
|------|-------|----------|
| 1 | Vite project + `main.jsx` + `App.jsx` | 1 |
| 2 | `MainLayout` with `Header` + `Footer` | 4, 5 |
| 3 | `data/courses.js` (course data) | 2 |
| 4 | `CourseCard` + `SectionHeading` | 3, 4, 5, 6, 7 |
| 5 | `Courses` page with search | 7, 8, 9, 17 |
| 6 | `CourseDetail` page (`/course/:id`) | 6, 15 |
| 7 | `Home` hero (`Session`) + sections | 3–7 |
| 8 | `Contact` form + validation | 8, 9, 10, 13 |
| 9 | `AuthContext` + `Dashboard` | 9, 14 |
| 10 | Redux enrollment counter | 18 |
| 11 | `Routerdom` with lazy routes | 15 |
| 12 | Tailwind theme + light background | 16 |
| 13 | Custom hooks (`useFetch`, `useDebounce`, `useLocalStorage`) | 11, 12, 17 |

### Run, build and deploy

```bash
npm run dev       # local development (http://localhost:5173)
npm run lint      # check code quality
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

To publish: push to GitHub, then import the repo at **vercel.com** (framework preset: **Vite**). Every push auto-deploys.

---

# Quick Reference — Day → Concept → File

| Day | Concept | Key file(s) |
|-----|---------|-------------|
| 1 | React intro & setup | `src/main.jsx`, `src/App.jsx` |
| 2 | JavaScript fundamentals | `src/data/courses.js` |
| 3 | JSX | all components |
| 4 | Components | `src/components/**`, `src/layout/MainLayout.jsx` |
| 5 | Props | `src/components/ui/SectionHeading.jsx`, `CourseCard.jsx` |
| 6 | Conditional rendering | `Courses.jsx`, `Header.jsx`, `CourseDetail.jsx` |
| 7 | Lists & keys | `Courses.jsx`, `Header.jsx`, `Session.jsx` |
| 8 | Event handling | `CourseCard.jsx`, `Contact.jsx`, `Courses.jsx` |
| 9 | useState | `Courses.jsx`, `Contact.jsx`, `Dashboard.jsx` |
| 10 | Forms & validation | `src/pages/Contact.jsx` |
| 11 | useEffect | `Header.jsx`, `useDebounce.js`, `useFetch.js` |
| 12 | API integration | `src/hooks/useFetch.js`, `Testimonials.jsx` |
| 13 | useRef | `Contact.jsx`, `Header.jsx` |
| 14 | Context API | `src/context/AuthContext.jsx` |
| 15 | React Router | `src/routerdom/Routerdom.jsx`, `CourseDetail.jsx` |
| 16 | Tailwind CSS | `src/index.css`, `vite.config.js` |
| 17 | Custom & advanced hooks | `src/hooks/**`, `Courses.jsx` |
| 18 | Redux Toolkit | `src/store/**`, `Header.jsx` |

---

*Kusblaks — Learn Tech Skills · Build Real Projects · Grow with AI*
