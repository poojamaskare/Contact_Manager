import React from 'react';
import ContactCard from './ContactCard';
import './ContactList.css';

function ContactList({ contacts, onEdit, onDelete }) {
  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onEdit={() => onEdit(contact)}
          onDelete={() => onDelete(contact.id)}
        />
      ))}
    </div>
  );
}

export default ContactList;
