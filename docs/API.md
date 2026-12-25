# D-market API contract

Windows and later iOS clients use the same contract. Default mode is mock.

## Switch to live backend

```
VITE_API_MODE=live
VITE_API_BASE_URL=https://api.driveuz.uz
```

All live requests send:

- `Authorization: Bearer <accessToken>`
- `Accept-Language: uz | ru | en`
- `Content-Type: application/json`

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/v1/auth/otp/request` | Send SMS code |
| POST | `/v1/auth/otp/verify` | Return session + profile |
| GET | `/v1/me` | Current profile |
| GET | `/v1/places?q=` | Destination search |
| GET | `/v1/tariffs` | Taxi tariffs |
| POST | `/v1/rides` | Create taxi ride |
| GET | `/v1/rides/:id` | Ride status |
| POST | `/v1/rides/:id/cancel` | Cancel ride |
| GET | `/v1/history` | Trips and orders |
| GET | `/v1/notifications` | Inbox |
| GET | `/v1/restaurants` | Restaurant list |
| GET | `/v1/products?category=` | Catalog |
| POST | `/v1/orders` | Marketplace order |
| GET | `/v1/cargo/offers` | Cargo bids |
| GET | `/v1/intercity/trips` | Intercity trips |
| GET | `/v1/partners` | Partner services |

## Demo OTP

- `123456` success
- `000000` invalid
- `111111` expired
- `999999` blocked
