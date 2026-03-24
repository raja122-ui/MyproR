# DevMaster X Portfolio

A cyberpunk-themed full-stack portfolio website with 3D effects, hacking interface, and e-commerce client management.

## Tech Stack

- **Frontend**: React.js + Vite + Three.js + Framer Motion
- **Backend**: Python Django + Django REST Framework
- **Database**: SQLite3

## Features

- 3D animated background with particles and geometric shapes
- Hacker-style terminal UI with scanlines and glitch effects
- Matrix rain animation
- Client management (name, mobile, email, website)
- Client reviews with ratings
- Contact form with message system
- Skills showcase with categorized tags
- Projects portfolio
- Responsive design
- GitHub & LinkedIn integration

## Installation

### Backend Setup

```bash
cd portfolio_backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional, for admin panel)
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

The backend will run at `http://localhost:8000`

### Frontend Setup

```bash
cd portfolio-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run at `http://localhost:5173`

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/clients/` | GET, POST | List/Create clients |
| `/api/reviews/` | GET, POST | List/Create reviews |
| `/api/contact/` | GET, POST | List/Create contact messages |
| `/api/skills/` | GET, POST | List/Create skills |
| `/api/projects/` | GET, POST | List/Create projects |
| `/api/services/` | GET, POST | List/Create services |
| `/api/stats/` | GET | Get portfolio statistics |

## Admin Panel

Access the Django admin panel at `http://localhost:8000/admin/`

## Project Structure

```
portfolio_backend/
├── manage.py
├── requirements.txt
├── portfolio/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── api/
    ├── models.py
    ├── views.py
    ├── serializers.py
    ├── urls.py
    └── admin.py

portfolio-frontend/
├── src/
│   ├── api/
│   │   └── index.js
│   ├── components/
│   │   ├── index.jsx
│   │   └── ThreeBackground.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── components.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

## Customization

### Update GitHub & LinkedIn URLs

Edit in `portfolio-frontend/src/components/index.jsx`:
```javascript
const GITHUB_URL = 'https://github.com/your-github';
const LINKEDIN_URL = 'https://linkedin.com/in/your-linkedin';
```

### Update API URL

Edit in `portfolio-frontend/src/api/index.js`:
```javascript
export const API_URL = 'http://localhost:8000/api';
```

## Screenshots

The portfolio includes:
- Terminal-style hero section with typewriter effect
- 3D animated background with floating geometric shapes
- Matrix rain effect
- Scanlines and glitch overlays
- Cyberpunk color scheme (green, cyan, pink accents)
- Responsive design for all devices

## License

MIT License - Feel free to use and modify!
