# Event Management API

A Node.js/Express backend for managing events, registrations, users, uploads, and admin reporting. It uses Supabase for database access, JWT for authentication, and supports image uploads through Cloudinary and AWS S3 integrations.

## Tech Stack

- Node.js
- Express
- Supabase
- JWT authentication
- Multer for file uploads
- Cloudinary and AWS S3 for media/storage workflows

## Features

- User registration, login, logout
- Role-based access control for USER, ORGANIZER, ADMIN, and SUPER_ADMIN
- Event creation, updates, approval flow, and admin event management
- Event registration, attendance tracking, and participant management
- User profile management and organizer application flow
- Image upload and delete support
- Admin-only system reports

## Project Structure

- `server.js` starts the application
- `src/app.js` configures middleware and routes
- `src/config/` contains environment, database, and storage config
- `src/controllers/` contains request handlers
- `src/middleware/` contains auth, error, role, and upload middleware
- `src/repositories/` contains database access helpers
- `src/routes/` contains API route definitions
- `src/services/` contains business logic and storage helpers
- `src/utils/` contains shared helpers
- `src/validators/` contains request validation rules

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root and add the required values:

```env
PORT=5000
JWT_SECRET=your_jwt_secret
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

AWS_REGION=your_aws_region
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
AWS_S3_BUCKET=your_s3_bucket_name
AWS_BUCKET_NAME=your_s3_bucket_name
```

3. Start the development server:

```bash
npm run dev
```

4. Start the app in production mode:

```bash
npm start
```

## API Overview

Base URL: `/api`

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`

### Users

- `GET /api/users/profile`
- `PUT /api/users/profile`
- `POST /api/users/apply-organizer`
- `GET /api/users/admin/list`
- `POST /api/users/admin/manage-role`
- `DELETE /api/users/admin/user/:id`

### Events

- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events`
- `PUT /api/events/:id`
- `DELETE /api/events/:id`
- `GET /api/events/admin/queue`
- `GET /api/events/admin/all`
- `GET /api/events/:id/participants`
- `PATCH /api/events/:id/status`

### Registrations

- `GET /api/registrations/my-events`
- `POST /api/registrations/:eventId/register`
- `DELETE /api/registrations/:eventId/cancel`
- `PATCH /api/registrations/:id/attendance`
- `GET /api/registrations/:eventId/participants`
- `DELETE /api/registrations/admin/:id`

### Uploads

- `POST /api/upload`
- `DELETE /api/upload/:folder/:filename`

### Reports

- `GET /api/reports`

## Health Check

- `GET /` returns a simple JSON message confirming the API is running.

## Notes

- The server fails fast if `JWT_SECRET` or Supabase credentials are missing.
- Uploaded files are served from the `/uploads` static path.