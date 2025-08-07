import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import {
  getContacts,
  addContact,
  deleteContact,
  updateContact,
} from "./services/contactService";

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    const data = await getContacts();
    setContacts(data);
  };

  const handleAdd = async (contact) => {
    const newContact = await addContact(contact);
    setContacts((prev) => [...prev, newContact]);
  };

  const handleDelete = async (id) => {
    await deleteContact(id);
    setContacts((prev) => prev.filter((c) => c.id !== id));
    if (editingContact && editingContact.id === id) {
      setEditingContact(null);
    }
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
  };

  const handleUpdate = async (id, updatedContact) => {
    const updated = await updateContact(id, updatedContact);
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? updated : c))
    );
    setEditingContact(null);
  };

  const cancelEdit = () => {
    setEditingContact(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 ">
      <h1 className="text-3xl font-bold mb-6 text-center text-white">📇 Contact Manager</h1>
      <ContactForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingContact={editingContact}
        cancelEdit={cancelEdit}
      />
      <ContactList
        contacts={contacts}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}
