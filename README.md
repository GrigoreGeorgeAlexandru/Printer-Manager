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

### Docker Swarm commands

```
docker swarm init
docker stack deploy -c docker-stack.yml printer-stack
docker stack services printer-stack
docker service scale printer-stack_frontend=2
docker stack rm printer-stack

```

# Docker Swarm vs Kubernetes

## Docker Swarm

### Pros
- Easy setup
- Simpler learning curve
- Native Docker integration
- Good for small projects

### Cons
- Fewer enterprise features
- Smaller ecosystem
- Less scalable than Kubernetes
- Less advanced networking

---

## Kubernetes

### Pros
- Industry standard
- Extremely scalable
- Advanced orchestration
- Self-healing containers
- Huge ecosystem

### Cons
- Complex setup
- Steeper learning curve
- More configuration required
- Higher resource usage

---

## Recommendation

For this project, Docker Swarm is more suitable because:

- Smaller application size
- Easier deployment
- Faster development setup
- Simpler maintenance
- Lower infrastructure complexity

Kubernetes would be more appropriate for:
- Large-scale enterprise systems
- Microservice-heavy architectures
- High-traffic production environments