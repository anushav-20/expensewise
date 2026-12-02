# Architecture

This document explains how ExpenseWise is put together. The [README](../README.md) gives the overview.

## 1. Goals

- Give a clear monthly picture of spending.
- Keep the API idiomatic and the frontend small.

## 2. Modules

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

## 3. Flow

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

## 4. Design notes

- Aggregation happens in the API so the client only draws results.

## 5. Known limitations

- No tests.
- Development-only security settings.
- SQLite only; single currency.
