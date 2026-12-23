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
| `IMAGEKIT_PUBLIC_KEY` | For image uploads | ImageKit public key. |
| `IMAGEKIT_PRIVATE_KEY` | For image uploads | ImageKit private key. |
| `IMAGEKIT_URL_ENDPOINT` | For image uploads | ImageKit URL endpoint. |

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a user |
| `POST` | `/api/auth/login` | Login user |
| `POST` | `/api/auth/logout` | Logout user |
| `POST` | `/api/auth/refresh` | Generate a new access token |
| `GET` | `/api/auth/me` | Get logged-in user |
| `PATCH` | `/api/users/profile` | Update the logged-in user's name |
| `PATCH` | `/api/users/avatar` | Update the logged-in user's profile picture |
| `PATCH` | `/api/users/change-password` | Change the logged-in user's password |
| `GET` | `/api/users/profile/:id` | Get a user profile |
| `GET` | `/api/users/search?query=<name>` | Search users by name |

Registration and login set HTTP-only `accessToken` and `refreshToken` cookies.
Access tokens expire after 15 minutes; refresh tokens expire after 2 days.
The `me` and user update endpoints use the access-token cookie. The refresh
endpoint uses the refresh-token cookie. Send registration fields as `name`,
`email`, and `password`; an optional avatar can be sent as a multipart file
field named `avatar`.

Profile updates accept a JSON `name` field. Password updates accept
`currentPassword` and `newPassword`. Avatar updates use the multipart file field
`avatar`. User search takes a `query` URL parameter.
