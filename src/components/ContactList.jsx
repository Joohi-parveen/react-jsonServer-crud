import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";

export default function ContactList({ contacts, onDelete, onEdit }) {
  if (!contacts.length) {
    return (
      <div className="text-center text-gray-400 italic mt-8">
        No contacts found. Add your first contact!
      </div>
    );
  }

  return (
    <ul className="space-y-4 mt-8 max-w-xl mx-auto">
      {contacts.map((c) => (
        <li
          key={c.id}
          className="flex justify-between items-center bg-white shadow-sm hover:shadow-md transition-all p-4 rounded-lg border border-gray-200"
        >
          {/* Contact Info */}
          <div>
            <p className="text-lg font-medium text-gray-800">{c.name}</p>
            <p className="text-sm text-gray-500">{c.email}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded-md text-sm font-medium"
              onClick={() => onEdit(c)}
            >
              <FontAwesomeIcon icon={faEdit} />
              Edit
            </button>
            <button
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-md text-sm font-medium"
              onClick={() => {
                if (window.confirm("Are you sure you want to delete this contact?")) {
                  onDelete(c.id);
                }
              }}
            >
              <FontAwesomeIcon icon={faTrash} />
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
