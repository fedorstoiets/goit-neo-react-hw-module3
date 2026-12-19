import { useEffect, useState } from 'react';
import ContactForm from '../ContactForm/ContactForm.jsx';
import ContactList from '../ContactList/ContactList.jsx';
import SearchBox from '../SearchBox/SearchBox.jsx';
import css from './App.module.css';

const STORAGE_KEY = 'phonebook-contacts';

const initialContacts = [
  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
];

function getInitialContacts() {
  try {
    const savedContacts = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (
      Array.isArray(savedContacts) &&
      savedContacts.every(
        (contact) =>
          contact &&
          typeof contact.id === 'string' &&
          typeof contact.name === 'string' &&
          typeof contact.number === 'string',
      ) &&
      new Set(savedContacts.map((contact) => contact.id)).size === savedContacts.length
    ) {
      return savedContacts;
    }
  } catch {
    // Invalid or unavailable storage must not prevent the app from working.
  }
  return initialContacts;
}

export default function App() {
  const [contacts, setContacts] = useState(getInitialContacts);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    } catch {
      // Contact management still works during this session.
    }
  }, [contacts]);

  function addContact(newContact) {
    setContacts((previousContacts) => [...previousContacts, newContact]);
  }

  function deleteContact(contactId) {
    setContacts((previousContacts) => previousContacts.filter(({ id }) => id !== contactId));
  }

  const normalizedFilter = filter.trim().toLowerCase();
  const visibleContacts = contacts.filter(({ name }) =>
    name.toLowerCase().includes(normalizedFilter),
  );

  return (
    <main className={css.page}>
      <header className={css.header}>
        <h1>Phonebook</h1>
      </header>

      <div className={css.layout}>
        <ContactForm onAdd={addContact} />
        <section className={css.contacts} aria-labelledby="contacts-title">
          <div className={css.sectionHeader}>
            <h2 id="contacts-title">Contacts</h2>
            <span className={css.count} role="status">
              {visibleContacts.length} of {contacts.length}
            </span>
          </div>
          <SearchBox value={filter} onChange={setFilter} />
          <ContactList
            contacts={visibleContacts}
            onDelete={deleteContact}
            hasContacts={contacts.length > 0}
          />
        </section>
      </div>
    </main>
  );
}
