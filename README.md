# ExpenseWise — Personal Finance and Expense Tracker

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![Django](https://img.shields.io/badge/Django-092E20?logo=django&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

A full-stack expense tracker with JWT authentication, category-wise spend breakdown, monthly budgets and interactive charts.

> **Stack:** Django · Django REST Framework · SimpleJWT · SQLite · React · Chart.js · React Router · Axios · Vite

---

## Contents

- [Why I built this](#why-i-built-this)
- [Screenshots](#screenshots)
- [Features](#features)
- [How it works](#how-it-works)
- [Quick start](#quick-start)
- [API](#api)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Testing](#testing)
- [Security](#security)
- [Deployment](#deployment)
- [Configuration](#configuration)
- [Extending the project](#extending-the-project)
- [Future improvements](#future-improvements)
- [Further documentation](#further-documentation)

---

## Why I built this

The problem this project addresses, and the approach it takes:

- **Useful summary:** monthly total, budget limit and a category breakdown in one endpoint.
- **Visual:** an interactive pie chart of spending by category.
- **Idiomatic API:** DRF ViewSets and routers.

## Screenshots

No screenshots have been added yet. Run the app (see [Quick start](#quick-start)).

## Features

| Area | What it does |
| --- | --- |
| **Auth** | JWT login, registration and protected routes |
| **Expenses** | Add and view expenses with category, amount, date and notes |
| **Dashboard** | Monthly summary: total spent, budget limit and category breakdown |
| **Chart** | Interactive pie chart of spending by category (Chart.js) |
| **API** | REST API built with DRF ViewSets and routers |

## How it works

The React dashboard reads one summary endpoint and the CRUD endpoints behind it.

```mermaid
flowchart LR
    UI([React + Chart.js]) -->|JWT| API[Django REST Framework]
    API --> EX[Expenses]
    API --> CAT[Categories]
    API --> BUD[Monthly budgets]
    EX --> DB[(SQLite)]
    CAT --> DB
    BUD --> DB
    API --> SUM[GET /api/dashboard/summary/<br/>totals + category breakdown]
    SUM --> UI
```

1. Users register and log in; the API returns JWT tokens used for protected routes.
2. Expenses, categories and budgets are managed through DRF ViewSets registered on a router.
3. `/api/dashboard/summary/` aggregates the month's total, the budget limit and the spend per category.
4. The React dashboard draws the category breakdown as a Chart.js pie chart.

## Quick start

Requires **Python 3** and **Node.js**.

### Backend

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Server runs on `http://localhost:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs on `http://localhost:5173`.

## API

Base URL `http://localhost:8000`.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/token/` | Log in; returns JWT tokens |
| POST | `/api/auth/register/` | Register a new user |
| GET / POST | `/api/expenses/` | List or create expenses |
| GET / POST | `/api/categories/` | List or create categories |
| GET / POST | `/api/budgets/` | List or create monthly budgets |
| GET | `/api/dashboard/summary/` | Monthly totals and category breakdown |

## Scripts

| Command | Description |
| --- | --- |
| `python manage.py runserver` (in `backend/`) | Start the Django API on port 8000 |
| `python manage.py migrate` (in `backend/`) | Apply database migrations |
| `python manage.py createsuperuser` (in `backend/`) | Create an admin user for `/admin` |
| `npm run dev` (in `frontend/`) | Vite dev server on port 5173 |
| `npm run build` (in `frontend/`) | Production build of the frontend |
| `npm run preview` (in `frontend/`) | Serve the production build locally |

## Project structure

```
expensewise/
├── backend/
│   ├── expensewise/
│   │   ├── settings.py           # Django settings
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── tracker/
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py             # Expense, Category, Budget
│   │   ├── serializers.py        # DRF serializers
│   │   ├── urls.py               # Routers
│   │   └── views.py              # ViewSets and dashboard summary
│   ├── manage.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx               # Dashboard, forms and charts
    │   ├── api.js                # Axios client
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Architecture

- The `tracker` app holds models, serializers, views and routes; `expensewise/` is the Django project configuration.
- The frontend wraps API calls in `src/api.js` and draws charts with `react-chartjs-2`.
- Authentication is stateless JWT.

More detail in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Testing

There are **no automated tests yet** (`tracker/` has no `tests.py`). Django's test runner and DRF's `APIClient` are the natural way to add them; see [Future improvements](#future-improvements).

## Security

This is a local development setup. What the code does and does not do:

- `SECRET_KEY` is a development value hard-coded in `settings.py` (`django-insecure-dev-key-change-in-prod`). Move it to an environment variable before any real use.
- `DEBUG = True`, `ALLOWED_HOSTS = ["*"]` and `CORS_ALLOW_ALL_ORIGINS = True` are set for local development and must be tightened for production.
- Authentication uses **SimpleJWT** with a 12-hour access token.
- The expense, category and budget endpoints require authentication (`IsAuthenticated`); registration is open (`AllowAny`).

## Deployment

Not deployed anywhere. It runs locally with `manage.py runserver` and SQLite (see [Quick start](#quick-start)). The roadmap mentions AWS Elastic Beanstalk for the backend and Vercel for the frontend; that has not been done. A real deployment needs `DEBUG = False`, a real `SECRET_KEY`, an explicit `ALLOWED_HOSTS` and CORS allow-list, a production database and a WSGI server such as gunicorn.

## Configuration

Settings are in `backend/expensewise/settings.py`; there are no environment variables yet. The database is a local SQLite file, JWT access tokens last 12 hours, and the frontend expects the API at `http://localhost:8000`.

## Extending the project

- **New expense field:** add it in `tracker/models.py`, run `makemigrations` and `migrate`, then expose it in `tracker/serializers.py`.
- **New report:** add an endpoint beside the dashboard summary in `tracker/views.py`.
- **New chart:** add a component in `frontend/src/`.

## Future improvements

What I'd build next, roughly in priority order:

1. Tests for the API and the summary calculation.
2. Move `SECRET_KEY` and debug flags to environment variables.
3. Recurring expenses and reminders.
4. Export the monthly report as PDF.
5. Deploy the backend on AWS Elastic Beanstalk and the frontend on Vercel.

## Further documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): modules, data flow and the reasoning behind the main pieces
- [`CONTRIBUTING.md`](CONTRIBUTING.md): workflow, conventions and the pull request checklist
- [`CHANGELOG.md`](CHANGELOG.md)

---

Built by Anusha V · https://www.linkedin.com/in/anushav20
