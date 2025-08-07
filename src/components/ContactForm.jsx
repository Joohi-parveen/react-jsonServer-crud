import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faPlus, faEdit, faTimes } from "@fortawesome/free-solid-svg-icons";

export default function ContactForm({ onAdd, onUpdate, editingContact, cancelEdit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name);
      setEmail(editingContact.email);
    } else {
      setName("");
      setEmail("");
    }
  }, [editingContact]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      alert("Name and Email are required");
      return;
    }

    const contact = { name, email };

    if (editingContact) {
      onUpdate(editingContact.id, contact);
    } else {
      onAdd(contact);
    }

    setName("");
    setEmail("");
  };

  return (
    <div className="p-6 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl w-full max-w-xl p-6 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          {editingContact ? "Edit Contact" : "Add New Contact"}
        </h2>

        {/* Name Field */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            <FontAwesomeIcon icon={faUser} className="mr-2 text-blue-600" />
            Full Name
          </label>
          <input
            className="border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg px-4 py-2 w-full outline-none"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-blue-600" />
            Email Address
          </label>
          <input
            className="border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg px-4 py-2 w-full outline-none"
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-between items-center">
          <button
            type="submit"
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-white font-medium ${
              editingContact ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            <FontAwesomeIcon icon={editingContact ? faEdit : faPlus} />
            {editingContact ? "Update Contact" : "Add Contact"}
          </button>

          {editingContact && (
            <button
              type="button"
              className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg"
              onClick={cancelEdit}
            >
              <FontAwesomeIcon icon={faTimes} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
