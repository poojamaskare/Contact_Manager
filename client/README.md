# Contact Manager - Frontend

## Description
React frontend for Contact Manager application with a modern UI.

### Features
- Add, view, edit, and delete contacts
- Search contacts by name, email, or phone
- Input validation
- Error handling and success messages
- Responsive design
- Clean and intuitive user interface

### Installation

```bash
cd client
npm install
```

### Running the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

### Project Structure

```
src/
├── components/
│   ├── ContactForm.js      # Form to add/edit contacts
│   ├── ContactForm.css
│   ├── ContactList.js      # List of contacts
│   ├── ContactList.css
│   ├── ContactCard.js      # Individual contact card
│   ├── ContactCard.css
│   ├── SearchBar.js        # Search functionality
│   └── SearchBar.css
├── App.js                  # Main application component
├── App.css
├── index.js               # React entry point
└── index.css
```

### Features

#### Add Contact
- Form with validation
- Required fields: Name, Email, Phone
- Optional field: Address
- Real-time character count for address

#### Edit Contact
- Click "Edit" button on any contact card
- Form populated with current data
- Cancel button to discard changes

#### Delete Contact
- Click "Delete" button on any contact
- Confirmation dialog to prevent accidental deletion

#### Search Contacts
- Search by name, email, or phone number
- Real-time filtering

### Validation

- **Name**: Must not be empty
- **Email**: Must be valid email format
- **Phone**: Must be valid phone number (E.164 format)
- **Address**: Maximum 200 characters

### Environment Variables

Create a `.env.local` file if needed:

```
REACT_APP_API_URL=http://localhost:5000/api
```

### Requirements

- Node.js 14.0 or higher
- npm or yarn

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
