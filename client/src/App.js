import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const API_BASE_URL = 'http://localhost:5000/api';

  // Fetch all contacts
  const fetchContacts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/contacts`);
      setContacts(response.data.data);
      setFilteredContacts(response.data.data);
    } catch (err) {
      setError('Failed to fetch contacts. Make sure the server is running.');
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch contacts on component mount
  useEffect(() => {
    fetchContacts();
  }, []);

  // Handle search
  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredContacts(contacts);
    } else {
      try {
        const response = await axios.get(`${API_BASE_URL}/contacts/search/${query}`);
        setFilteredContacts(response.data.data);
      } catch (err) {
        console.error('Error searching contacts:', err);
      }
    }
  };

  // Handle add/update contact
  const handleSaveContact = async (contactData) => {
    setError(null);
    try {
      if (editingContact) {
        // Update existing contact
        const response = await axios.put(
          `${API_BASE_URL}/contacts/${editingContact.id}`,
          contactData
        );
        setContacts(contacts.map(c => c.id === editingContact.id ? response.data.data : c));
        setSuccess('Contact updated successfully!');
        setEditingContact(null);
      } else {
        // Create new contact
        const response = await axios.post(`${API_BASE_URL}/contacts`, contactData);
        setContacts([...contacts, response.data.data]);
        setSuccess('Contact created successfully!');
      }
      fetchContacts();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.errors?.join(', ') || 
                          err.response?.data?.message || 
                          'Error saving contact';
      setError(errorMessage);
      console.error('Error saving contact:', err);
    }
  };

  // Handle delete contact
  const handleDeleteContact = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      setError(null);
      try {
        await axios.delete(`${API_BASE_URL}/contacts/${id}`);
        setContacts(contacts.filter(c => c.id !== id));
        setSuccess('Contact deleted successfully!');
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Failed to delete contact');
        console.error('Error deleting contact:', err);
      }
    }
  };

  // Handle edit contact
  const handleEditContact = (contact) => {
    setEditingContact(contact);
    window.scrollTo(0, 0);
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📇 Contact Manager</h1>
        <p>Manage your contacts efficiently</p>
      </header>

      <div className="app-container">
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="main-content">
          <div className="form-section">
            <h2>{editingContact ? 'Edit Contact' : 'Add New Contact'}</h2>
            <ContactForm
              onSubmit={handleSaveContact}
              initialData={editingContact}
              onCancel={handleCancelEdit}
            />
          </div>

          <div className="contacts-section">
            <h2>Your Contacts</h2>
            <SearchBar value={searchQuery} onChange={handleSearch} />
            {loading ? (
              <div className="loading">Loading contacts...</div>
            ) : filteredContacts.length === 0 ? (
              <div className="empty-state">
                {searchQuery ? 'No contacts found matching your search.' : 'No contacts yet. Add one to get started!'}
              </div>
            ) : (
              <ContactList
                contacts={filteredContacts}
                onEdit={handleEditContact}
                onDelete={handleDeleteContact}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
