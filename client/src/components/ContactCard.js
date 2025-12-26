import React from 'react';
import './ContactCard.css';

function ContactCard({ contact, onEdit, onDelete }) {
  return (
    <div className="contact-card">
      <div className="contact-info">
        <h3 className="contact-name">{contact.name}</h3>
        <div className="contact-detail">
          <span className="label">📧 Email:</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <div className="contact-detail">
          <span className="label">📱 Phone:</span>
          <a href={`tel:${contact.phone}`}>{contact.phone}</a>
        </div>
        {contact.address && (
          <div className="contact-detail">
            <span className="label">📍 Address:</span>
            <span>{contact.address}</span>
          </div>
        )}
        {contact.createdAt && (
          <div className="contact-meta">
            Added: {new Date(contact.createdAt).toLocaleDateString()}
          </div>
        )}
      </div>
      <div className="contact-actions">
        <button className="btn-edit" onClick={onEdit} title="Edit contact">
          ✏️ Edit
        </button>
        <button className="btn-delete" onClick={onDelete} title="Delete contact">
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default ContactCard;
