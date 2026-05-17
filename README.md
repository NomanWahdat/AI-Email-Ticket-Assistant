# AI-Email-Ticket-Assistant

An intelligent customer support ticket management system powered by AI. Built with a Django REST Framework backend and a modern React frontend, this application automates ticket categorization, priority detection, and response generation using multiple AI providers (Ollama, Groq, and Gemini).

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [AI Provider Configuration](#ai-provider-configuration)
- [API Documentation](#api-documentation)
- [User Roles & Permissions](#user-roles--permissions)
- [AI Engine](#ai-engine)
- [Environment Variables](#environment-variables)
- [License](#license)

---

## Features

- **Authentication & Authorization**
  - JWT-based secure login and registration
  - Role-based access control (Customer, Staff, Admin)
  - Token refresh mechanism
  - Password change functionality

- **Ticket Management**
  - Create, view, update, and delete support tickets
  - Advanced filtering by category, priority, and status
  - Full-text search across tickets
  - Pagination for large ticket volumes
  - Ticket assignment to staff members

- **AI-Powered Automation**
  - **Auto-Categorization**: Automatically classifies tickets into Payment, Technical, Refund, Account, or General
  - **Priority Detection**: Intelligently assigns Low, Medium, or High priority based on ticket content
  - **AI Response Generation**: Generates professional, customer-friendly draft responses
  - **Multi-Provider Support**: Choose between local AI (Ollama), Groq Cloud, or Google Gemini
  - **Regenerate AI Response**: Staff can regenerate AI responses on demand

- **Analytics Dashboard**
  - Total, open, resolved, and high-priority ticket counts
  - Category-based issue breakdown
  - Recent activity feed
  - 7-day trend statistics

- **Activity Tracking**
  - Latest submitted tickets
  - Recently resolved tickets
  - Recently updated tickets

- **Settings & Preferences**
  - User profile management
  - Customizable user preferences
  - Secure password updates

- **Modern UI/UX**
  - Responsive design with Tailwind CSS
  - Lucide React icons
  - Skeleton loaders and empty states
  - Form validation with React Hook Form
  - Dark-themed dashboard aesthetic

---

## Tech Stack

**Backend**
- Python 3.11+
- Django 4.2.7
- Django REST Framework 3.14.0
- Django REST Framework SimpleJWT 5.3.0
- Django CORS Headers 4.7.0
- Django Filter 23.5
- SQLite (default database)

**Frontend**
- React 19.2.5
- Vite 8.0.11
- React Router DOM 7.15.0
- Tailwind CSS 4.2.4
- Lucide React 1.14.0
- React Hook Form 7.75.0
- Axios 1.16.0

**AI Providers**
- Ollama (Local LLMs - default: llama2)
- Groq Cloud API (mixtral-8x7b-32768)
- Google Gemini API (gemini-pro)

---

## Screenshots

> Place your application screenshots inside the `screenshots/` directory and update the paths below.

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Tickets List
![Tickets](screenshots/tickets.png)

### Create Ticket
![Create Ticket](screenshots/create-ticket.png)

### AI-Generated Response
![AI Response](screenshots/ai-response.png)

### Analytics
![Analytics](screenshots/analytics.png)

### Activity Feed
![Activity](screenshots/activity.png)

### Settings
![Settings](screenshots/settings.png)

### Help Center
![Help Center](screenshots/help-center.png)

---

## Project Structure

```
AI-Email-Ticket-Assistant/
├── ai_ticket_assistant/          # Django Backend
│   ├── ai_engine/                # AI services & classification logic
│   │   └── services/
│   │       ├── ai_service.py           # Multi-provider AI response engine
│   │       ├── classification_service.py # Category & priority detection
│   │       └── ticket_automation_service.py # End-to-end ticket processing
│   ├── ai_ticket_assistant/      # Django project settings & URLs
│   ├── tickets/                  # Ticket models, views, serializers, permissions
│   ├── users/                    # User authentication, preferences, password management
│   ├── .env                      # Environment variables (not committed)
│   ├── .env.example              # Example environment configuration
│   ├── db.sqlite3                # SQLite database
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/                     # React Frontend
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   ├── context/              # React context (AuthContext)
│   │   ├── layouts/              # Dashboard layout
│   │   ├── pages/                # Application pages
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Tickets.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Activity.jsx
│   │   │   ├── Settings.jsx
│   │   │   ├── HelpCenter.jsx
│   │   │   ├── PrivacyPolicy.jsx
│   │   │   └── NotFound.jsx
│   │   ├── routes/               # Protected & public route wrappers
│   │   ├── services/             # Axios API service
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/                  # Application screenshots
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.11 or higher
- Node.js 18 or higher
- Git
- (Optional) Ollama installed locally for local AI

---

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd ai_ticket_assistant
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your preferred AI provider settings and API keys.

5. **Run migrations:**
   ```bash
   python manage.py migrate
   ```

6. **Create a superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start the development server:**
   ```bash
   python manage.py runserver
   ```
   The API will be available at `http://127.0.0.1:8000/`

---

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173/`

---

### AI Provider Configuration

The application supports three AI providers. Configure them in `ai_ticket_assistant/.env`:

| Provider | Variable | Description |
|----------|----------|-------------|
| **Local (Ollama)** | `USE_LOCAL_AI=True` | Requires Ollama running locally |
| **Groq** | `USE_GROQ=True` + `GROQ_API_KEY=...` | Cloud-based, fast inference |
| **Gemini** | `USE_GEMINI=True` + `GEMINI_API_KEY=...` | Google's Gemini Pro model |

**Priority Order:**
1. If `USE_LOCAL_AI=True` - attempts Ollama first
2. If `USE_GROQ=True` and key provided - falls back to Groq
3. If `USE_GEMINI=True` and key provided - falls back to Gemini

The system gracefully handles provider failures and attempts the next available provider.

---

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/api/auth/register/` | Register a new user | Public |
| `POST` | `/api/auth/login/` | Login and receive JWT tokens | Public |
| `POST` | `/api/auth/refresh/` | Refresh access token | Authenticated |
| `GET` | `/api/auth/me/` | Get current user details | Authenticated |
| `PUT` | `/api/auth/preferences/` | Update user preferences | Authenticated |
| `POST` | `/api/auth/change-password/` | Change password | Authenticated |

### Ticket Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/tickets/` | List all tickets (staff sees all, customers see own) | Authenticated |
| `POST` | `/api/tickets/` | Create a new ticket | Public |
| `GET` | `/api/tickets/<ticket_id>/` | Retrieve a specific ticket | Authenticated + Owner/Staff |
| `PUT` | `/api/tickets/<ticket_id>/` | Update a ticket | Staff only |
| `DELETE` | `/api/tickets/<ticket_id>/` | Delete a ticket | Admin only |
| `POST` | `/api/tickets/<ticket_id>/regenerate/` | Regenerate AI response | Staff only |
| `GET` | `/api/tickets/analytics/` | Get ticket analytics | Staff only |
| `GET` | `/api/tickets/activity/` | Get recent activity | Staff only |

**Query Parameters for `/api/tickets/`:**
- `?category=payment` - Filter by category
- `?priority=high` - Filter by priority
- `?status=open` - Filter by status
- `?search=keyword` - Search across ticket fields
- `?ordering=-created_at` - Sort results

---

## User Roles & Permissions

| Role | Permissions |
|------|-------------|
| **Customer** | Create tickets, view own tickets, update preferences, change password |
| **Staff** | All customer permissions + view all tickets, update tickets, regenerate AI responses, view analytics & activity |
| **Admin** | All staff permissions + delete tickets, full Django admin access |

---

## AI Engine

### Classification Service
The system uses a hybrid approach for ticket classification:

1. **Keyword Matching (Fast)**: Scans ticket messages for predefined keyword sets to instantly categorize and prioritize
2. **AI Fallback (Smart)**: If keyword matching is inconclusive, sends the message to the configured AI provider for intelligent classification

### AI Service
A robust multi-provider abstraction that:
- Attempts providers in priority order
- Handles timeouts and failures gracefully
- Returns an empty string if all providers fail (never crashes the ticket creation flow)

### Ticket Automation Pipeline
When a ticket is created:
1. Category is auto-detected
2. Priority is auto-detected
3. A professional AI response draft is generated
4. All data is saved to the ticket automatically

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `USE_LOCAL_AI` | `True` | Enable Ollama local AI |
| `USE_GROQ` | `False` | Enable Groq cloud AI |
| `USE_GEMINI` | `False` | Enable Gemini cloud AI |
| `GROQ_API_KEY` | `""` | Groq API key |
| `GEMINI_API_KEY` | `""` | Google Gemini API key |
| `OLLAMA_BASE_URL` | `http://localhost:11434` | Ollama server URL |

---

## License

This project is open-source and available under the MIT License.

---

## Author

**Noman Wahdat**

- GitHub: [@NomanWahdat](https://github.com/NomanWahdat)

---

> **Note**: Remember to add your own screenshots to the `screenshots/` directory and update the image paths in this README for a complete project showcase.
