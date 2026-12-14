# User Service Frontend

A Vue 3 frontend for my user service backend (`https://github.com/Marie-Pascale/user-service`). It provides interfaces for authentication and administration of users, permissions, roles, and groups.

## Features

- Local login and registration
- Protected routes and Bearer-session authentication
- User creation, listing, editing, and deletion
- Permission creation, listing, editing, and deletion
- Role creation, listing, editing, and deletion
- Group creation, listing, editing, and deletion
- Automatic handling of expired sessions
- English and French interface translations

## Prerequisites

- Node.js 20 or later
- npm
- A running instance of the user service backend
- Docker and Docker Compose, if using the containerized setup

The backend is expected to run at `http://localhost:8080` by default. The frontend must be able to reach it through the browser.

## Configuration

Create or update `.env` in the project root:

```dotenv
VITE_API_BASE_URL=http://localhost:8080
```

`VITE_API_BASE_URL` is the public base URL of the user service backend. The value must include the protocol and host, with no trailing path unless required by the backend deployment.

Restart the Vite development server after changing environment variables.

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173`.

The development server also exposes on `0.0.0.0:5173` when configured through Vite or Docker.

## Docker

Start the frontend with Docker Compose:

```bash
docker compose up --build
```

Open `http://localhost:5173`.

Stop the containers:

```bash
docker compose down
```

The Compose configuration mounts the repository into the container and sets `VITE_API_BASE_URL=http://localhost:8080`.

## Production Build

Create an optimized build:

```bash
npm run build
```

The generated files are written to `dist/`.

Preview the build locally:

```bash
npm run preview
```

For deployment, serve the contents of `dist/` with an HTTP server configured to support Vue Router's history mode. Configure the backend URL at build time because Vite environment variables are embedded in the production bundle.

## Backend API

This project is a frontend client for the user service backend. Backend endpoints are described in [`openapi.yaml`](./openapi.yaml).

The frontend currently expects session-based authentication:

1. Log in through `POST /auth/login`.
2. Store the returned session token.
3. Send it as `Authorization: Bearer <token>` on authenticated requests.

The API client reads the token from `localStorage` under the key `session_token`.

Typical backend routes include:

- `/auth/login` and `/auth/logout`
- `/users`
- `/permissions`
- `/roles`
- `/groups`
- `/me`

Actual authorization, availability, permissions, and route behavior depend on the connected backend and the user's account privileges.

## Project Structure

- `src/api/` - Axios API client and backend endpoint modules
- `src/stores/` - Pinia authentication state
- `src/router/` - Application routes and authentication guard
- `src/views/` - Page and form components
- `src/i18n/` - English and French translations
- `openapi.yaml` - Backend API specification
- `Dockerfile` - Frontend container definition
- `docker-compose.yml` - Local frontend container configuration

## Technology

- Vue 3
- Vite
- Vue Router
- Pinia
- Axios

## Disclaimer

This project is intended as a frontend interface for a user service backend and is provided for development and demonstration purposes. It must be connected to a compatible backend and is not a standalone authentication or identity system.

Authentication and authorization decisions are enforced by the backend. This frontend does not replace server-side security controls. Do not deploy this application in production without appropriate HTTPS, CORS, access-control, secret-management, validation, logging, monitoring, and backup procedures.

The software is provided "as is", without warranty of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. The maintainers are not responsible for data loss, security incidents, service interruptions, or other damages resulting from use of this software.
