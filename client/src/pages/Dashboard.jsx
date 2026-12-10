
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, FileUp, Loader2 } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { documentAPI } from "../services/api";
import Sidebar from "../components/Sidebar";
import DocumentCard from "../components/DocumentCard";
import ShareModal from "../components/ShareModal";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [activeTab, setActiveTab] = useState("owned");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [shareDocument, setShareDocument] = useState(null);

  // Load all documents
  const loadDocuments = useCallback(async () => {
    try {
      setError("");

      const response = await documentAPI.getAll();

      setDocuments(response.data.documents || []);
    } catch (err) {
      console.error("Load documents error:", err);

      setError(
        err.response?.data?.message || "Could not load documents"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  // Current user ID
  const currentUserId = user?.id || user?._id;

  // Owned documents
  const ownedDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const ownerId = doc.owner?._id || doc.owner;

      return String(ownerId) === String(currentUserId);
    });
  }, [documents, currentUserId]);

  // Shared documents
  const sharedDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const ownerId = doc.owner?._id || doc.owner;

      return String(ownerId) !== String(currentUserId);
    });
  }, [documents, currentUserId]);

  // Search and filter
  const visibleDocuments = (
    activeTab === "owned" ? ownedDocuments : sharedDocuments
  ).filter((doc) =>
    (doc.title || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Create document
  const handleCreate = async () => {
    try {
      setError("");

      const response = await documentAPI.create("Untitled Document");

      const newDocument = response.data.document;

      if (!newDocument?._id) {
        throw new Error("Document was created but ID was not returned");
      }

      navigate(`/documents/${newDocument._id}`);
    } catch (err) {
      console.error("Create document error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Could not create document"
      );
    }
  };

  // Open document
  const handleOpen = (id) => {
    if (!id) {
      setError("Document ID is missing");
      return;
    }

    navigate(`/documents/${id}`);
  };

  // Rename document
  const handleRename = async (document) => {
    const title = window.prompt(
      "Enter new document name:",
      document.title
    );

    if (!title?.trim() || title.trim() === document.title) {
      return;
    }

    try {
      setError("");

      await documentAPI.update(document._id, {
        title: title.trim()
      });

      await loadDocuments();
    } catch (err) {
      console.error("Rename error:", err);

      setError(
        err.response?.data?.message || "Rename failed"
      );
    }
  };

  // Delete document
  const handleDelete = async (document) => {
    const confirmed = window.confirm(
      `Delete "${document.title}" permanently?`
    );

    if (!confirmed) return;

    try {
      setError("");

      await documentAPI.delete(document._id);

      await loadDocuments();
    } catch (err) {
      console.error("Delete error:", err);

      setError(
        err.response?.data?.message || "Delete failed"
      );
    }
  };

  // Open share modal
  const handleShare = (document) => {
    setShareDocument(document);
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Import TXT and MD files
  const handleImport = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      setError("");

      // Validate extension
      if (!/\.(txt|md)$/i.test(file.name)) {
        throw new Error(
          "Only .txt and .md files are supported"
        );
      }

      // Validate file size
      if (file.size > 1024 * 1024) {
        throw new Error(
          "Maximum file size is 1 MB"
        );
      }

      // Read file
      const text = await file.text();

      const title = file.name.replace(/\.(txt|md)$/i, "");

      // Create document
      const response = await documentAPI.create(
        title.slice(0, 150) || "Imported Document"
      );

      const doc = response.data.document;

      if (!doc?._id) {
        throw new Error("Could not create imported document");
      }

      // Convert plain text lines to TipTap paragraphs
      const content = {
        type: "doc",
        content: text.split(/\r?\n/).map((line) => ({
          type: "paragraph",
          ...(line
            ? {
                content: [
                  {
                    type: "text",
                    text: line
                  }
                ]
              }
            : {})
        }))
      };

      // Save imported content
      await documentAPI.update(doc._id, {
        content
      });

      // Open imported document
      navigate(`/documents/${doc._id}`);
    } catch (err) {
      console.error("Import error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Import failed"
      );
    } finally {
      event.target.value = "";
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onCreate={handleCreate}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="min-w-0 flex-1 px-6 py-8 md:px-10">

        <div className="mx-auto max-w-6xl">

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-sm text-slate-500">
                Welcome back, {user?.name || "User"}
              </p>

              <h1 className="mt-1 text-3xl font-bold text-slate-900">
                {activeTab === "owned"
                  ? "My Documents"
                  : "Shared With Me"}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Your workspace for ideas and collaboration.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2">

              {/* Import */}
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium hover:bg-slate-50">

                <FileUp size={17} />

                Import File

                <input
                  type="file"
                  accept=".txt,.md,text/plain,text/markdown"
                  className="hidden"
                  onChange={handleImport}
                />

              </label>

              {/* New Document */}
              <button
                type="button"
                onClick={handleCreate}
                className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                + New Document
              </button>

            </div>
          </div>

          {/* Search */}
          <div className="mt-9 flex max-w-md items-center gap-3 rounded-xl border bg-white px-4">

            <Search size={19} className="text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents..."
              className="w-full py-3 outline-none"
            />

          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-5 flex items-center justify-between rounded-lg bg-red-50 p-3 text-sm text-red-600">

              <span>{error}</span>

              <button
                type="button"
                onClick={() => setError("")}
                className="font-semibold"
              >
                Close
              </button>

            </div>
          )}

          {/* Document List */}
          <div className="mt-9">

            <div className="mb-5 flex items-center justify-between">

              <h2 className="font-semibold text-slate-800">
                {activeTab === "owned"
                  ? "Your documents"
                  : "Documents shared with you"}
              </h2>

              <span className="text-sm text-slate-500">
                {visibleDocuments.length} documents
              </span>

            </div>

            {/* Loading */}
            {loading ? (

              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-indigo-600" />
              </div>

            ) : visibleDocuments.length === 0 ? (

              /* Empty State */
              <div className="rounded-2xl border border-dashed bg-white py-20 text-center">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <FileUp size={25} />
                </div>

                <h3 className="text-lg font-semibold text-slate-800">
                  No documents found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Create a document or import a text file to get started.
                </p>

                {activeTab === "owned" && (
                  <button
                    type="button"
                    onClick={handleCreate}
                    className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    Create Document
                  </button>
                )}

              </div>

            ) : (

              /* Document Cards */
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {visibleDocuments.map((doc) => (

                  <DocumentCard
                    key={doc._id}
                    document={doc}
                    currentUserId={currentUserId}
                    onOpen={handleOpen}
                    onRename={handleRename}
                    onDelete={handleDelete}
                    onShare={handleShare}
                  />

                ))}

              </div>

            )}

          </div>

        </div>
      </main>

      {/* Share Modal */}
      {shareDocument && (

        <ShareModal
          document={shareDocument}
          currentUserId={currentUserId}
          onClose={() => setShareDocument(null)}
          onUpdated={(updated) => {

            setShareDocument(updated);

            setDocuments((oldDocuments) =>
              oldDocuments.map((doc) =>
                doc._id === updated._id
                  ? updated
                  : doc
              )
            );

          }}
        />

      )}

    </div>
  );
};

export default Dashboard;
