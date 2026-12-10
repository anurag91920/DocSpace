
import {
  FileText,
  Users,
  Plus,
  LogOut,
  PanelLeftClose
} from "lucide-react";

const Sidebar = ({
  user,
  activeTab,
  setActiveTab,
  onCreate,
  onLogout
}) => {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">

      <div className="flex h-16 items-center gap-3 border-b px-5">
        <div className="rounded-lg bg-indigo-600 p-2 text-white">
          <FileText size={21} />
        </div>

        <span className="text-xl font-bold text-slate-900">
          DocSpace
        </span>
      </div>

      <div className="p-4">
        <button
          onClick={onCreate}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          New Document
        </button>
      </div>

      <div className="px-3">
        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <button
          onClick={() => setActiveTab("owned")}
          className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${
            activeTab === "owned"
              ? "bg-indigo-50 font-semibold text-indigo-700"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <FileText size={18} />
          My Documents
        </button>

        <button
          onClick={() => setActiveTab("shared")}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${
            activeTab === "shared"
              ? "bg-indigo-50 font-semibold text-indigo-700"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Users size={18} />
          Shared With Me
        </button>
      </div>

      <div className="mt-auto border-t p-4">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {user?.name}
            </p>
            <p className="truncate text-xs text-slate-500">
              {user?.email}
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
