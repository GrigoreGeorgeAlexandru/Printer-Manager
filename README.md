# Hello World endpoint

Hello World API endpoint built with Python and FastAPI.

## Tech Stack

- Python 3
- FastAPI
- Uvicorn

## Setup

```bash
source venv/bin/activate #activate virtual environment
pip install -r requirements.txt #install dependencies
uvicorn app.main:app --reload #run app

```

## Database

PostgreSQL runs in a Docker container.

### Start Database

```bash
docker start postgres

```

### OpenAPI Documentation

```bash
uvicorn app.main:app --reload #run the app

```

access: http://localhost:8000/docs

### Core Endpoints

- `/printers` – manage printers
- `/companies` – manage client companies
- `/reservations` – manage printer reservations
