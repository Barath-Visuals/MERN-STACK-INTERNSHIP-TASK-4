
## 8. Real-Time Communication — Socket.io

Notely uses Socket.io for real-time note change notifications.

### Connection

The frontend connects to the backend Socket.io server using:

`VITE_API_URL`

### Event

| Event | Description |
|---|---|
| `notes:changed` | Notifies connected clients that a note has changed |

The backend emits `notes:changed` after:
- Creating a note
- Updating a note
- Deleting a note

### Client behavior

When the frontend receives `notes:changed`, it fetches the latest notes using the authenticated REST API.

The event does not contain note content or private note data.

## 9. Performance Improvements

- Debounced search input to reduce unnecessary API requests.
- MongoDB indexes for frequently used queries, where configured.
- Pagination to limit the number of notes retrieved per request.
- React performance optimizations, where implemented.

## 10. Deployment Configuration

### Backend environment variables

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

### Frontend environment variable

- `VITE_API_URL`

For production, `CLIENT_URL` must match the deployed frontend origin, and `VITE_API_URL` must point to the deployed backend.
