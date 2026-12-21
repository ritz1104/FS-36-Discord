# Server

## Setup

From the `server` directory, install dependencies and start the API:

```sh
npm install
node server.js
```

Configure these environment variables before starting the server:

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | API port; defaults to `5000`. |
| `MONGO_URI` | Yes | MongoDB connection string. |
| `JWT_SECRET` | Yes | Secret used to sign and verify access and refresh tokens. |
| `NODE_ENV` | No | Set to `production` to enable secure auth cookies. |
| `IMAGEKIT_PUBLIC_KEY` | For avatar uploads | ImageKit public key. |
| `IMAGEKIT_PRIVATE_KEY` | For avatar uploads | ImageKit private key. |
| `IMAGEKIT_URL_ENDPOINT` | For avatar uploads | ImageKit URL endpoint. |

Avatar files are accepted during registration as multipart form data in the
`avatar` field. Multer keeps the uploaded file in memory and the server sends
it to ImageKit; it is not saved to local disk. Registration without an avatar
does not require ImageKit credentials.

## Authentication API

The API base path is `/api`.

| Method | Path | Purpose | Authentication |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Create an account. Send `name`, `email`, and `password` as JSON or multipart form fields; optionally include an `avatar` file. | No |
| `POST` | `/auth/login` | Sign in with JSON `email` and `password`. | No |
| `GET` | `/auth/getme` | Get the current user's profile. | Yes |
| `POST` | `/auth/logout` | Revoke refresh tokens and clear auth cookies. | Yes |
| `POST` | `/auth/refresh-token` | Rotate the refresh token and issue a new access token. | Refresh-token cookie |
| `PATCH` | `/users/change-password` | Change the password with JSON `currentPassword` and `newPassword`. | Yes |

Successful registration and login set HTTP-only `accessToken` and
`refreshToken` cookies. Access tokens expire after 15 minutes; refresh tokens
expire after 2 days. Protected endpoints accept the access token cookie or an
`Authorization: Bearer <access-token>` header.

The registered profile's avatar URL is returned as `avtar`, matching the
existing user model field.
