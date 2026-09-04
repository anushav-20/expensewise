# ExpenseWise - Personal Finance & Expense Tracker

A full-stack expense tracking app with JWT authentication, category-wise spend breakdown,
monthly budgets, and interactive charts.

**Tech Stack:** Django, Django REST Framework, SimpleJWT, SQLite, React.js, Chart.js, React Router, Axios

## Features
- JWT-based authentication (login, protected routes)
- Add / view expenses with category, amount, date, and notes
- Monthly dashboard summary - total spent, budget limit, category breakdown
- Interactive pie chart of spending by category (Chart.js)
- REST API built with Django REST Framework ViewSets + Routers

## Screenshots

Add your own screenshots here once you run the app locally - for example,
the main dashboard view and one key interaction (e.g. a completed action or
a filled-in result). Save images under an `images/` folder and reference them
like: `![Dashboard](images/dashboard.png)`

## Getting Started

### Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Server runs on `http://localhost:8000`

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:5173`

## Key API Endpoints
| Method | Endpoint | Description |
|--------|-------------------------------|--------------------------------|
| POST | `/api/token/` | Login, returns JWT tokens |
| POST | `/api/auth/register/` | Register new user |
| GET/POST | `/api/expenses/` | List / create expenses |
| GET/POST | `/api/categories/` | List / create categories |
| GET/POST | `/api/budgets/` | List / create monthly budgets |
| GET | `/api/dashboard/summary/` | Monthly totals + category breakdown |

## Roadmap
- [ ] Recurring expenses & reminders
- [ ] Export monthly report as PDF
- [ ] Deploy backend on AWS Elastic Beanstalk, frontend on Vercel

---
Built by **Anusha V** - [LinkedIn](https://www.linkedin.com/in/anushav20)
