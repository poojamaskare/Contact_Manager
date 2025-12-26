# Contact Manager Application

A modern contact management application built with React, Node.js/Express, and in-memory data storage.

## Project Overview

This is a full-stack contact management application that allows users to create, read, update, and delete (CRUD) contacts with a clean, responsive user interface.

### Technology Stack

**Frontend:**
- React 18.2
- Axios (HTTP client)
- CSS3 with modern styling

**Backend:**
- Node.js
- Express.js
- CORS support
- Body-parser for JSON handling

**Data Storage:**
- In-memory storage (no database required)

## Project Structure

```
contact_Manager/
├── server/                 # Node.js/Express backend
│   ├── server.js          # Main server file
│   ├── package.json
│   └── README.md
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContactForm.js
│   │   │   ├── ContactList.js
│   │   │   ├── ContactCard.js
│   │   │   └── SearchBar.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── README.md
└── README.md
```

## Features

### Contact Management
- ✅ **Create**: Add new contacts with name, email, phone, and address
- ✅ **Read**: View all contacts in a organized list
- ✅ **Update**: Edit existing contact information
- ✅ **Delete**: Remove contacts with confirmation

### Additional Features
- 🔍 **Search**: Find contacts by name, email, or phone number
- ✔️ **Validation**: Client-side and server-side input validation
- 💬 **Error Handling**: Clear error messages and success notifications
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

## Getting Started

### Prerequisites
- Node.js (v14.0 or higher)
- npm or yarn

### Installation & Setup

#### 1. Install Backend Dependencies

```bash
cd server
npm install
```

#### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### Running the Application

#### Terminal 1 - Start the Backend Server

```bash
cd server
npm start
```

The server will run on `http://localhost:5000`

#### Terminal 2 - Start the Frontend Application

```bash
cd client
npm start
```

The application will open at `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/contacts` | Get all contacts |
| GET | `/contacts/:id` | Get a single contact |
| POST | `/contacts` | Create a new contact |
| PUT | `/contacts/:id` | Update a contact |
| DELETE | `/contacts/:id` | Delete a contact |
| GET | `/contacts/search/:query` | Search contacts |
| GET | `/health` | Health check |

### Contact Object

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "createdAt": "2025-12-27T10:30:00.000Z"
}
```

### Request/Response Examples

#### Create Contact
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St"
  }'
```

#### Response (Success)
```json
{
  "success": true,
  "message": "Contact created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "createdAt": "2025-12-27T10:30:00.000Z"
  }
}
```

#### Response (Validation Error)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Email format is invalid"
  ]
}
```

## Validation Rules

| Field | Rules |
|-------|-------|
| Name | Required, non-empty |
| Email | Required, valid email format |
| Phone | Required, valid phone number (E.164) |
| Address | Optional, max 200 characters |

## Error Handling

All API responses follow a standard format:

```json
{
  "success": true/false,
  "message": "Description of the response",
  "data": {},
  "errors": []
}
```

The application handles:
- Input validation errors
- Duplicate email detection
- Missing or invalid data
- Server errors with user-friendly messages

## User Interface

### Main Page
- **Header**: Title and description
- **Left Panel**: Contact form for adding/editing
- **Right Panel**: Contact list with search functionality

### Contact Card
- Displays contact information
- Edit button to modify contact
- Delete button with confirmation
- Shows creation date

### Responsive Design
- Two-column layout on desktop
- Single-column layout on mobile
- Touch-friendly buttons and inputs

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Data Storage

This application uses **in-memory storage**, which means:
- ✅ Fast and responsive
- ✅ No database setup required
- ✅ Perfect for learning and prototyping
- ⚠️ Data is lost when the server restarts

To persist data, you can integrate MongoDB or another database by modifying the backend.

## Future Enhancements

- [ ] Add MongoDB integration
- [ ] Add user authentication
- [ ] Add contact categories/groups
- [ ] Add contact photo/avatar
- [ ] Add bulk import/export
- [ ] Add advanced filtering
- [ ] Add contact favorites/favorites list
- [ ] Add notification system
- [ ] Add dark mode

## License

MIT License

## Author

Contact Manager Application

---

## Quick Troubleshooting

### Backend not connecting
- Ensure the server is running on port 5000
- Check that all dependencies are installed
- Look for CORS errors in the browser console

### Frontend not loading
- Ensure you're on `http://localhost:3000`
- Clear browser cache and refresh
- Check that React dependencies are installed

### Validation errors
- Ensure email format is valid (e.g., user@domain.com)
- Phone must be in E.164 format (e.g., +1234567890)
- Address must not exceed 200 characters

## Support

For issues or questions, please check the README files in the `server` and `client` directories.
