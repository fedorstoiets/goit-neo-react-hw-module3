import Contact from '../Contact/Contact.jsx';
import css from './ContactList.module.css';

export default function ContactList({ contacts, onDelete, hasContacts }) {
  if (contacts.length === 0) {
    return (
      <p className={css.empty} role="status">
        {hasContacts ? 'No matching contacts.' : 'No contacts yet. Add your first contact.'}
      </p>
    );
  }

  return (
    <ul className={css.list}>
      {contacts.map((contact) => (
        <li key={contact.id}>
          <Contact contact={contact} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
