
import { useState } from "react";
import { X, UserPlus, Trash2 } from "lucide-react";
import { documentAPI } from "../services/api";

const ShareModal = ({ document, currentUserId, onClose, onUpdated }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isOwner =
    String(document.owner?._id || document.owner) === String(currentUserId);

  const handleShare = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await documentAPI.share(document._id, email);
      setEmail("");
      setMessage(response.data.message);
      onUpdated(response.data.document);
    } catch (err) {
      setError(err.response?.data?.message || "Sharing failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (userId) => {
    if (!window.confirm("Remove this user's access?")) return;

    try {
      await documentAPI.removeAccess(document._id, userId);
      onUpdated({
        ...document,
        sharedWith: document.sharedWith.filter(
          user => String(user._id) !== String(userId)
        )
      });
      setMessage("Access removed successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Could not remove access");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Share document</h2>
            <p className="mt-1 max-w-xs truncate text-sm text-slate-500">
              {document.title}
            </p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        {isOwner && (
          <form onSubmit={handleShare} className="space-y-3">
            <label className="text-sm font-medium">Add collaborator by email</label>

            <div className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="collaborator@example.com"
                className="min-w-0 flex-1 rounded-lg border px-3 py-2.5 outline-none focus:border-indigo-500"
              />

              <button
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                <UserPlus size={17} />
                {loading ? "Adding" : "Add"}
              </button>
            </div>
          </form>
        )}

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        {message && <p className="mt-3 text-sm text-emerald-600">{message}</p>}

        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold">People with access</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{document.owner?.name || "Owner"}</p>
                <p className="text-xs text-slate-500">{document.owner?.email}</p>
              </div>
              <span className="text-xs text-slate-500">Owner</span>
            </div>

            {document.sharedWith?.map(user => (
              <div key={user._id} className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{user.name}</p>
                  <p className="truncate text-xs text-slate-500">{user.email}</p>
                </div>

                {isOwner && (
                  <button
                    onClick={() => handleRemove(user._id)}
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    title="Remove access"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}

          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg border py-2.5 text-sm font-medium hover:bg-slate-50"
        >
          Done
        </button>

      </div>
    </div>
  );
};

export default ShareModal;
