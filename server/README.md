# Contact Manager - Backend

## Description
Node.js/Express backend API for Contact Manager application.

### Features
- CRUD operations for contacts
- Input validation
- Error handling
- In-memory data storage
- Search functionality
- CORS enabled

### Installation

```bash
cd server
npm install
```

### Running the Server

```bash
npm start
```

The server will run on `http://localhost:5000`

### API Endpoints

#### Get all contacts
```
GET /api/contacts
```

#### Get a single contact
```
GET /api/contacts/:id
```

#### Create a new contact
```
POST /api/contacts
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St"
}
```

#### Update a contact
```
PUT /api/contacts/:id
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St"
}
```

#### Delete a contact
```
DELETE /api/contacts/:id
```

#### Search contacts
```
GET /api/contacts/search/:query
```

#### Health check
```
GET /api/health
```

### Validation Rules

- **Name**: Required, non-empty
- **Email**: Required, valid email format
- **Phone**: Required, valid phone format (E.164)
- **Address**: Optional, max 200 characters

### Error Handling

All responses follow a standard format:

```json
{
  "success": true/false,
  "message": "Description",
  "data": {},
  "errors": []
}
```
