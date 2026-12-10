
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, Share2, FileText, Check, Loader2
} from "lucide-react";

import { documentAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Editor from "../components/Editor";
import ShareModal from "../components/ShareModal";

const DocumentEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [document, setDocument] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [shareOpen, setShareOpen] = useState(false);

  const timerRef = useRef(null);
  const latestRef = useRef({ title: "", content: null });
  const requestRef = useRef(Promise.resolve());

  const isOwner =
    String(document?.owner?._id || document?.owner) ===
    String(user?.id || user?._id);

  useEffect(() => {
    let active = true;

    const loadDocument = async () => {
      try {
        const response = await documentAPI.getOne(id);
        if (!active) return;

        const doc = response.data.document;

        setDocument(doc);
        setTitle(doc.title);
        setContent(doc.content);
        latestRef.current = {
          title: doc.title,
          content: doc.content
        };
      } catch (err) {
        if (active) {
          setSaveError(
            err.response?.data?.message || "Unable to open document"
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDocument();

    return () => {
      active = false;
      clearTimeout(timerRef.current);
    };
  }, [id]);

  const saveDocument = useCallback(async (data) => {
    setSaving(true);
    setSaveError("");

    const saveRequest = requestRef.current.then(() =>
      documentAPI.update(id, data)
    );

    requestRef.current = saveRequest.catch(() => {});

    try {
      const response = await saveRequest;
      setDocument(response.data.document);
    } catch (err) {
      setSaveError(
        err.response?.data?.message || "Unable to save document"
      );
    } finally {
      setSaving(false);
    }
  }, [id]);

  const scheduleSave = (nextData) => {
    latestRef.current = {
      ...latestRef.current,
      ...nextData
    };

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      saveDocument(latestRef.current);
    }, 800);
  };

  const handleTitleChange = (value) => {
    setTitle(value);
    scheduleSave({ title: value });
  };

  const handleContentChange = (value) => {
    setContent(value);
    scheduleSave({ content: value });
  };

  const handleBack = async () => {
    clearTimeout(timerRef.current);

    await saveDocument(latestRef.current);

    navigate("/dashboard");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!document) {
    return (
      <div className="p-10 text-center">
        <p className="text-red-600">
          {saveError || "Document not found"}
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-4 text-indigo-600"
        >
          Back to dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="sticky top-0 z-30 border-b bg-white">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8">

          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={handleBack}
              className="rounded-lg p-2 hover:bg-slate-100"
              title="Back to dashboard"
            >
              <ArrowLeft size={20} />
            </button>

            <FileText className="shrink-0 text-indigo-600" />

            <div className="min-w-0">
              <input
                value={title}
                onChange={e => handleTitleChange(e.target.value)}
                maxLength={150}
                className="w-full max-w-xs truncate font-semibold outline-none"
                aria-label="Document title"
              />

              <div className="flex items-center gap-1 text-xs text-slate-500">
                {saving ? (
                  <>
                    <Loader2 size={12} className="animate-spin" />
                    Saving...
                  </>
                ) : saveError ? (
                  <span className="text-red-600">{saveError}</span>
                ) : (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    Saved
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShareOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <Share2 size={16} />
              Share
            </button>
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 md:px-8">

        <div className="mb-5">
          <p className="text-sm text-slate-500">
            {isOwner ? "Owned by you" : `Shared by ${document.owner?.name || "another user"}`}
          </p>
        </div>

        <Editor
          key={document._id}
          content={content}
          onChange={handleContentChange}
        />

      </main>

      {shareOpen && (
        <ShareModal
          document={document}
          currentUserId={user?.id || user?._id}
          onClose={() => setShareOpen(false)}
          onUpdated={updated => setDocument(updated)}
        />
      )}

    </div>
  );
};

export default DocumentEditor;
