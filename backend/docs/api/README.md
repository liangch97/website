# Aurora Platform API Reference

Comprehensive API documentation for the Aurora backend service. This document summarizes available endpoints, request/response formats, authentication requirements, and links to generated artifacts.

> ✅ For the latest OpenAPI schema, run `pnpm --filter ./backend... run docs` to generate `backend/docs/api/openapi.json`.

## 📍 Base URLs

| Environment | REST Base URL | WebSocket URL |
|-------------|----------------|---------------|
| Development | `http://localhost:4000/api/v1` | `ws://localhost:4000` |
| Staging     | `https://staging.api.aurora.com/api/v1` | `wss://staging.api.aurora.com` |
| Production  | `https://api.aurora.com/api/v1` | `wss://api.aurora.com` |

All responses are JSON encoded unless specified otherwise.

## 🔐 Authentication

- **Access Tokens**: Short-lived JWTs (default 1 hour)
- **Refresh Tokens**: Long-lived JWTs (default 7 days)
- **Header**: `Authorization: Bearer <access_token>`

### Auth Workflow

1. User registers or logs in to receive both tokens
2. Use the access token for authenticated requests
3. When expired, call `/auth/refresh` with refresh token
4. Logout to invalidate refresh token

## 👥 User Roles & Permissions

| Role        | Description                               | Key Capabilities |
|-------------|-------------------------------------------|------------------|
| Admin       | Platform administrators                   | Manage users, system settings, audit logs |
| Manager     | Workspace / Team managers                 | Manage teams, projects, member access |
| Contributor | Standard user with edit permissions       | Create/edit content, upload files |
| Viewer      | Read-only user                            | View dashboards, read data |

Role enforcement occurs via middleware: `requireRole('Admin')`, etc.

## 🧠 Error Handling

Standard error response:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": [
      {
        "field": "email",
        "message": "Email must be valid"
      }
    ],
    "requestId": "01H6WVK3J9F0JK9V1Z1ZVMTR6V"
  }
}
```

Common error codes:
- `AUTH_INVALID_CREDENTIALS`
- `AUTH_TOKEN_EXPIRED`
- `AUTH_FORBIDDEN`
- `RESOURCE_NOT_FOUND`
- `VALIDATION_ERROR`
- `RATE_LIMITED`
- `INTERNAL_SERVER_ERROR`

## 🗂️ Endpoint Overview

### Authentication `/auth`

| Method | Endpoint               | Description              | Auth Required |
|--------|------------------------|--------------------------|----------------|
| POST   | `/auth/register`       | Create new account       | No             |
| POST   | `/auth/login`          | Login existing user      | No             |
| POST   | `/auth/logout`         | Invalidate refresh token | Yes            |
| POST   | `/auth/refresh`        | Refresh access token     | Yes (refresh token)|
| POST   | `/auth/forgot-password`| Request reset email      | No             |
| POST   | `/auth/reset-password` | Reset password using token| No           |
| GET    | `/auth/verify-email`   | Verify email using token | No             |

**Sample: Login**
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "SecurePass123!"
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_01H7G4...",
      "email": "admin@example.com",
      "name": "Aurora Admin",
      "role": "ADMIN"
    },
    "tokens": {
      "accessToken": "eyJhbGciOi...",
      "refreshToken": "eyJhbGciOi...",
      "expiresIn": 3600
    }
  }
}
```

### Users `/users`

| Method | Endpoint         | Description                     | Auth | Roles |
|--------|------------------|---------------------------------|------|-------|
| GET    | `/users/me`      | Current user profile            | Yes  | All   |
| PATCH  | `/users/me`      | Update profile                  | Yes  | All   |
| PATCH  | `/users/me/password` | Change password             | Yes  | All   |
| GET    | `/users`         | List users (with filters)       | Yes  | Admin |
| POST   | `/users`         | Invite/create new user          | Yes  | Admin |
| GET    | `/users/:id`     | Get user by ID                  | Yes  | Admin |
| PATCH  | `/users/:id`     | Update user                     | Yes  | Admin |
| DELETE | `/users/:id`     | Delete user                     | Yes  | Admin |

### Workspaces `/workspaces`

| Method | Endpoint                   | Description                         | Auth | Roles |
|--------|----------------------------|-------------------------------------|------|-------|
| GET    | `/workspaces`              | List workspaces user belongs to     | Yes  | All   |
| POST   | `/workspaces`              | Create workspace                    | Yes  | Admin, Manager |
| GET    | `/workspaces/:id`          | Get workspace details               | Yes  | Members |
| PATCH  | `/workspaces/:id`          | Update workspace                    | Yes  | Admin, Manager |
| DELETE | `/workspaces/:id`          | Archive workspace                   | Yes  | Admin |
| POST   | `/workspaces/:id/members`  | Invite member                       | Yes  | Admin, Manager |
| DELETE | `/workspaces/:id/members/:userId` | Remove member              | Yes  | Admin, Manager |

### Projects `/projects`

| Method | Endpoint                        | Description                       | Auth | Roles |
|--------|----------------------------------|-----------------------------------|------|-------|
| GET    | `/projects`                      | List projects                     | Yes  | Members |
| POST   | `/projects`                      | Create project                    | Yes  | Admin, Manager |
| GET    | `/projects/:id`                  | Get project details               | Yes  | Members |
| PATCH  | `/projects/:id`                  | Update project                    | Yes  | Admin, Manager |
| DELETE | `/projects/:id`                  | Archive project                   | Yes  | Admin |
| GET    | `/projects/:id/tasks`            | List project tasks                | Yes  | Members |
| POST   | `/projects/:id/tasks`            | Create task                       | Yes  | Admin, Manager, Contributor |

**Filtering**
```
GET /api/v1/projects?workspaceId=ws_01H7FJ...&status=active&search=marketing
```

### Tasks `/tasks`

| Method | Endpoint            | Description                             | Auth | Roles |
|--------|---------------------|-----------------------------------------|------|-------|
| GET    | `/tasks/:id`        | Get task details                        | Yes  | Members |
| PATCH  | `/tasks/:id`        | Update task fields                      | Yes  | Admin, Manager, Contributor |
| POST   | `/tasks/:id/comments` | Add comment                           | Yes  | Members |
| PATCH  | `/tasks/:id/assignee` | Assign user                           | Yes  | Admin, Manager |
| PATCH  | `/tasks/:id/status`  | Change status                          | Yes  | Admin, Manager, Contributor |
| DELETE | `/tasks/:id`        | Delete task                             | Yes  | Admin, Manager |

### Files `/files`

| Method | Endpoint                   | Description                         | Auth | Roles |
|--------|----------------------------|-------------------------------------|------|-------|
| POST   | `/files/upload`            | Upload file                         | Yes  | Members |
| GET    | `/files/:id`               | Get file metadata                   | Yes  | Members |
| GET    | `/files/:id/download`      | Download file                       | Yes  | Members |
| DELETE | `/files/:id`               | Delete file                         | Yes  | Admin, Manager |

Uploads support multipart form-data with the field `file`. Optional metadata fields:
- `resourceType` (project, task, workspace)
- `resourceId`
- `visibility` (private, workspace, public)

### Notifications `/notifications`

| Method | Endpoint              | Description                            | Auth | Roles |
|--------|-----------------------|----------------------------------------|------|-------|
| GET    | `/notifications`      | List notifications for current user    | Yes  | All   |
| PATCH  | `/notifications/:id`  | Mark notification as read              | Yes  | All   |
| POST   | `/notifications/read` | Mark multiple notifications as read    | Yes  | All   |

### Reports `/reports`

| Method | Endpoint            | Description                             | Auth | Roles |
|--------|---------------------|-----------------------------------------|------|-------|
| GET    | `/reports/projects` | Aggregated project metrics              | Yes  | Admin, Manager |
| GET    | `/reports/tasks`    | Task performance statistics             | Yes  | Admin, Manager |
| GET    | `/reports/team`     | Team member productivity metrics        | Yes  | Admin, Manager |

### System `/system`

| Method | Endpoint            | Description                             | Auth | Roles |
|--------|---------------------|-----------------------------------------|------|-------|
| GET    | `/health`           | Health check (no auth)                  | No   | -     |
| GET    | `/metrics`          | Prometheus metrics (auth by token)     | Yes  | Admin |
| GET    | `/version`          | Build version / git sha                 | No   | -     |

## 🔄 WebSocket Events

WebSocket server emits JSON payloads.

### Connection

```
{
  "type": "connection_ack",
  "data": {
    "connectionId": "ws_01H7GG...",
    "userId": "usr_01H7F3...",
    "role": "CONTRIBUTOR"
  }
}
```

### Outbound Events

| Event            | Description                         | Payload |
|------------------|-------------------------------------|---------|
| `task.updated`   | Task updated                        | `{ taskId, changes }` |
| `task.comment`   | New task comment                    | `{ taskId, comment }` |
| `notification`   | New notification                    | `{ notification }` |
| `workspace.member_added` | Member added to workspace  | `{ workspaceId, member }` |
| `presence.update` | Presence changes                   | `{ userId, status }` |

### Subscribing

```
{
  "type": "subscribe",
  "channel": "task",
  "resourceId": "task_01H7F..."
}
```

## 🧾 Pagination & Filtering

All collection endpoints support:

- `page` (default 1)
- `pageSize` (default 25, max 100)
- `sort` (e.g. `createdAt:desc`)
- `filter` (JSON encoded filters)

Example:
```
GET /api/v1/projects?page=2&pageSize=10&sort=name:asc&filter={"status":"active"}
```

Response format:
```json
{
  "success": true,
  "data": {
    "items": [/* array */],
    "total": 47,
    "page": 2,
    "pageSize": 10,
    "hasNextPage": true
  }
}
```

## 🧰 SDK & Clients

| Client      | Status | Location |
|-------------|--------|----------|
| TypeScript  | ✅     | `clients/typescript/` |
| Postman     | ✅     | `backend/docs/api/postman_collection.json` |
| Insomnia    | ✅     | `backend/docs/api/insomnia.json` |

Generate SDK:
```bash
pnpm --filter ./backend... run sdk:generate
```

## 🧪 Testing the API

### Postman

1. Import `backend/docs/api/postman_collection.json`
2. Set environment variables: `baseUrl`, `accessToken`
3. Run automated collection tests

### Thunder Client (VS Code)

Import `backend/docs/api/thunder-collection.json`

### Automated Contract Tests

```bash
pnpm --filter ./backend... run test:contract
```

## 🏷️ Versioning

- **Version**: `v1`
- **Headers**: `X-API-Version: 1`
- **Breaking Changes**: Released as new major version `/api/v2`

## 📝 Changelog

Change log stored in `backend/docs/api/CHANGELOG.md`.

## 🔒 Security

- TLS enforced in production
- JWT rotation and blacklisting
- Content Security Policy headers
- Rate limiting (100 req/min default)
- Audit logging for admin actions

## ♿ Accessibility & Compliance

- Error messages accessible and descriptive
- Input validation ensures data integrity
- GDPR compliant data handling

## 📎 References

- [Backend README](../../README.md)
- [Deployment Guide](../../../docs/DEPLOYMENT.md)
- [Testing Strategy](../../../docs/TESTING.md)
- [Frontend Integration Notes](../../../frontend/README.md#api-integration)

---

For questions or improvements, create an issue or reach out to the backend team.
