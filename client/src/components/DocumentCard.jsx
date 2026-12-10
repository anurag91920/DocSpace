
import {
    FileText,
    MoreVertical,
    Users,
    Pencil,
    Trash2,
    ExternalLink
} from "lucide-react";

import { useState } from "react";

const DocumentCard = ({
    document,
    currentUserId,
    onOpen,
    onRename,
    onDelete,
    onShare
}) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const isOwner =
        String(document.owner?._id || document.owner) ===
        String(currentUserId);

    const handleOpen = () => {
        if (typeof onOpen === "function") {
            onOpen(document._id);
        } else {
            console.error("onOpen callback is missing");
        }
    };

    const handleRename = () => {
        setMenuOpen(false);

        if (typeof onRename === "function") {
            onRename(document);
        } else {
            console.error("onRename callback is missing");
        }
    };

    const handleShare = () => {
        setMenuOpen(false);

        if (typeof onShare === "function") {
            onShare(document);
        } else {
            console.error(
                "onShare callback is missing. Check Dashboard.jsx"
            );
        }
    };

    const handleDelete = () => {
        setMenuOpen(false);

        if (typeof onDelete === "function") {
            onDelete(document);
        } else {
            console.error("onDelete callback is missing");
        }
    };

    return (
        <div className="group relative rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md">

            {/* Top Section */}
            <div className="flex items-start justify-between">

                <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                    <FileText size={23} />
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    aria-label="Document options"
                >
                    <MoreVertical size={19} />
                </button>

            </div>

            {/* Dropdown Menu */}
            {menuOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setMenuOpen(false)}
                    />

                    <div className="absolute right-4 top-14 z-20 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">

                        {isOwner ? (
                            <>
                                <button
                                    type="button"
                                    onClick={handleRename}
                                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                                >
                                    <Pencil size={15} />
                                    Rename
                                </button>

                                <button
                                    type="button"
                                    onClick={handleShare}
                                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                                >
                                    <Users size={15} />
                                    Share
                                </button>

                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 size={15} />
                                    Delete
                                </button>
                            </>
                        ) : (
                            <p className="px-3 py-2 text-xs text-slate-500">
                                Shared document
                            </p>
                        )}

                    </div>
                </>
            )}

            {/* Document Details */}
            <button
                type="button"
                onClick={handleOpen}
                className="mt-5 block w-full text-left"
            >
                <h3 className="truncate font-semibold text-slate-900">
                    {document.title || "Untitled Document"}
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                    Updated{" "}
                    {document.updatedAt
                        ? new Date(document.updatedAt).toLocaleDateString()
                        : "Recently"}
                </p>

                <p className="mt-2 flex items-center gap-1 text-xs text-indigo-600 opacity-0 transition group-hover:opacity-100">
                    Open document
                    <ExternalLink size={12} />
                </p>
            </button>

            {/* Bottom Section */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">

                <span
                    className={`rounded-full px-2.5 py-1 text-xs ${
                        isOwner
                            ? "bg-indigo-50 text-indigo-700"
                            : "bg-emerald-50 text-emerald-700"
                    }`}
                >
                    {isOwner ? "Owner" : "Shared with me"}
                </span>

                <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Users size={14} />
                    {document.sharedWith?.length || 0}
                </div>

            </div>

        </div>
    );
};

export default DocumentCard;
