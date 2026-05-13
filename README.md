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

### Authentication & Authorization Setup

This application uses Keycloak for authentication and role-based access control (RBAC) integrated with a FastAPI backend.

```bash
docker start keycloak  #start keycloak

```

```

curl http://localhost:8080 #make sure keycloak server is active, you can also access it in browser from this link

```

### Testing

This Application uses both manual testing using Postman and automated testing using pytest.
To run the automated testing, run:

```
pytest

```

### Dockerization

Both the backend and frontend parts of this application have been dockerized.

```
http://localhost:8005/ - to access backend
http://localhost:3000/ - to access frontend


```