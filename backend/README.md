# V-Accel Parking Network Backend

## Install

```bash
cd backend
npm install
cp .env.example .env
```

Install and start MongoDB locally so `mongodb://localhost:27017/v-accel` is available.

## Seed

```bash
npm run seed
npm run dev
```

Production build:

```bash
npm run build
npm start
```

The API runs on `http://localhost:4000/api`. Development OTP login accepts `123456`.

## Curl examples

Send OTP:

```bash
curl -X POST http://localhost:4000/api/auth/send-otp -H "Content-Type: application/json" -d "{\"phone\":\"9000000001\"}"
```

Verify OTP:

```bash
curl -X POST http://localhost:4000/api/auth/verify-otp -H "Content-Type: application/json" -d "{\"phone\":\"9000000001\",\"otp\":\"123456\"}"
```

Current user and logout:

```bash
curl http://localhost:4000/api/auth/me -H "Authorization: Bearer ACCESS_TOKEN"
curl -X POST http://localhost:4000/api/auth/logout -H "Authorization: Bearer ACCESS_TOKEN" -H "Content-Type: application/json" -d "{\"refreshToken\":\"REFRESH_TOKEN\"}"
```

Admins:

```bash
curl http://localhost:4000/api/admins -H "Authorization: Bearer SUPER_ADMIN_TOKEN"
curl http://localhost:4000/api/admins/admin-1 -H "Authorization: Bearer SUPER_ADMIN_TOKEN"
curl -X POST http://localhost:4000/api/admins -H "Authorization: Bearer SUPER_ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"name\":\"New Admin\",\"phone\":\"9000000007\",\"assignedAreas\":[],\"assignedSiteIds\":[]}"
curl -X PATCH http://localhost:4000/api/admins/admin-1 -H "Authorization: Bearer SUPER_ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"ACTIVE\"}"
curl -X PATCH http://localhost:4000/api/admins/admin-1/status -H "Authorization: Bearer SUPER_ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"INACTIVE\"}"
```

Providers:

```bash
curl http://localhost:4000/api/providers -H "Authorization: Bearer SUPER_ADMIN_TOKEN"
curl http://localhost:4000/api/providers/provider-1 -H "Authorization: Bearer SUPER_ADMIN_TOKEN"
curl -X PATCH http://localhost:4000/api/providers/provider-1/kyc -H "Authorization: Bearer SUPER_ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"kycStatus\":\"APPROVED\"}"
```

Sites:

```bash
curl http://localhost:4000/api/sites
curl http://localhost:4000/api/sites/site-1
curl http://localhost:4000/api/sites/pending -H "Authorization: Bearer SUPER_ADMIN_TOKEN"
curl -X POST http://localhost:4000/api/sites -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"name\":\"New Site\",\"address\":\"Chennai\",\"latitude\":13,\"longitude\":80,\"openingTime\":\"06:00\",\"closingTime\":\"22:00\",\"providerId\":\"provider-1\",\"area\":\"OMR\",\"city\":\"Chennai\",\"operatingModel\":\"NETWORK_PARTNER\",\"vehicleTypes\":[\"CAR\"]}"
curl -X PATCH http://localhost:4000/api/sites/site-1 -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"name\":\"Updated Site\"}"
curl -X PATCH http://localhost:4000/api/sites/site-1/status -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"ACTIVE\"}"
curl -X PATCH http://localhost:4000/api/sites/site-3/verify -H "Authorization: Bearer SUPER_ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"APPROVED\"}"
```

Zones and slots:

```bash
curl http://localhost:4000/api/sites/site-1/zones
curl -X POST http://localhost:4000/api/zones -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"siteId\":\"site-1\",\"name\":\"Zone C\",\"vehicleType\":\"EV\"}"
curl http://localhost:4000/api/sites/site-1/slots
curl http://localhost:4000/api/slots/slot-1
curl -X POST http://localhost:4000/api/sites/site-1/slots -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"zoneId\":\"zone-1\",\"code\":\"A10\",\"vehicleType\":\"CAR\",\"status\":\"AVAILABLE\"}"
curl -X PATCH http://localhost:4000/api/slots/slot-1/status -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"OCCUPIED\"}"
```

Pricing:

```bash
curl http://localhost:4000/api/pricing -H "Authorization: Bearer ACCESS_TOKEN"
curl -X POST http://localhost:4000/api/pricing -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"siteId\":\"site-1\",\"vehicleType\":\"CAR\",\"timeBand\":\"FULL_DAY\",\"dayType\":\"WEEKDAY\",\"hourlyRate\":35}"
curl -X PATCH http://localhost:4000/api/pricing/pr-1 -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"hourlyRate\":32}"
```
