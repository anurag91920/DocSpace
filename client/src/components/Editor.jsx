
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold, Italic, Underline as UnderlineIcon,
  Heading1, Heading2, List, ListOrdered,
  Undo, Redo, Quote
} from "lucide-react";

const ToolButton = ({ active, onClick, children, title }) => (
  <button
    type="button"
    title={title}
    onClick={onClick}
    className={`rounded-md p-2 transition ${
      active
        ? "bg-indigo-100 text-indigo-700"
        : "text-slate-600 hover:bg-slate-100"
    }`}
  >
    {children}
  </button>
);

const Editor = ({ content, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: "Start writing your document..."
      })
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getJSON());
    },
    editorProps: {
      attributes: {
        class: "ProseMirror min-h-[500px] px-8 py-8 focus:outline-none"
      }
    }
  });

  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 border-b bg-white p-3">

        <ToolButton
          title="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={18} />
        </ToolButton>

        <ToolButton
          title="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={18} />
        </ToolButton>

        <ToolButton
          title="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon size={18} />
        </ToolButton>

        <div className="mx-1 h-6 border-l" />

        <ToolButton
          title="Heading 1"
          active={editor.isActive("heading", { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          <Heading1 size={19} />
        </ToolButton>

        <ToolButton
          title="Heading 2"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 size={19} />
        </ToolButton>

        <div className="mx-1 h-6 border-l" />

        <ToolButton
          title="Bullet List"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List size={19} />
        </ToolButton>

        <ToolButton
          title="Numbered List"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={19} />
        </ToolButton>

        <ToolButton
          title="Quote"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote size={18} />
        </ToolButton>

        <div className="mx-1 h-6 border-l" />

        <ToolButton
          title="Undo"
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo size={18} />
        </ToolButton>

        <ToolButton
          title="Redo"
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo size={18} />
        </ToolButton>

      </div>

      <EditorContent editor={editor} />

    </div>
  );
};

export default Editor;
