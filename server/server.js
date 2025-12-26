const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage for contacts
let contacts = [];
let nextId = 1;

// Validation helper
const validateContact = (contact) => {
  const errors = [];
  
  if (!contact.name || contact.name.trim() === '') {
    errors.push('Name is required');
  }
  
  if (!contact.email || contact.email.trim() === '') {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    errors.push('Email format is invalid');
  }
  
  if (!contact.phone || contact.phone.trim() === '') {
    errors.push('Phone is required');
  } else if (!/^\+?[1-9]\d{1,14}$/.test(contact.phone.replace(/[-\s()]/g, ''))) {
    errors.push('Phone format is invalid');
  }
  
  if (contact.address && contact.address.trim().length > 200) {
    errors.push('Address must not exceed 200 characters');
  }
  
  return errors;
};

// Routes

// GET all contacts
app.get('/api/contacts', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: contacts,
      count: contacts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving contacts',
      error: error.message
    });
  }
});

// GET a single contact by ID
app.get('/api/contacts/:id', (req, res) => {
  try {
    const { id } = req.params;
    const contact = contacts.find(c => c.id === parseInt(id));
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving contact',
      error: error.message
    });
  }
});

// CREATE a new contact
app.post('/api/contacts', (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    
    // Validation
    const errors = validateContact({ name, email, phone, address });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    
    // Check for duplicate email
    const existingContact = contacts.find(c => c.email.toLowerCase() === email.toLowerCase());
    if (existingContact) {
      return res.status(400).json({
        success: false,
        message: 'A contact with this email already exists'
      });
    }
    
    const newContact = {
      id: nextId++,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      address: address ? address.trim() : '',
      createdAt: new Date().toISOString()
    };
    
    contacts.push(newContact);
    
    res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      data: newContact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating contact',
      error: error.message
    });
  }
});

// UPDATE a contact
app.put('/api/contacts/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address } = req.body;
    
    const contact = contacts.find(c => c.id === parseInt(id));
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    
    // Validation
    const errors = validateContact({ name, email, phone, address });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    
    // Check for duplicate email (excluding current contact)
    const existingContact = contacts.find(c => 
      c.id !== parseInt(id) && c.email.toLowerCase() === email.toLowerCase()
    );
    if (existingContact) {
      return res.status(400).json({
        success: false,
        message: 'A contact with this email already exists'
      });
    }
    
    contact.name = name.trim();
    contact.email = email.trim().toLowerCase();
    contact.phone = phone.trim();
    contact.address = address ? address.trim() : '';
    contact.updatedAt = new Date().toISOString();
    
    res.status(200).json({
      success: true,
      message: 'Contact updated successfully',
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating contact',
      error: error.message
    });
  }
});

// DELETE a contact
app.delete('/api/contacts/:id', (req, res) => {
  try {
    const { id } = req.params;
    const index = contacts.findIndex(c => c.id === parseInt(id));
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    
    const deletedContact = contacts.splice(index, 1);
    
    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
      data: deletedContact[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting contact',
      error: error.message
    });
  }
});

// Search contacts
app.get('/api/contacts/search/:query', (req, res) => {
  try {
    const { query } = req.params;
    const searchTerm = query.toLowerCase();
    
    const results = contacts.filter(contact => 
      contact.name.toLowerCase().includes(searchTerm) ||
      contact.email.toLowerCase().includes(searchTerm) ||
      contact.phone.includes(searchTerm)
    );
    
    res.status(200).json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching contacts',
      error: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'An error occurred'
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Contact Manager Server running on http://localhost:${PORT}`);
});
