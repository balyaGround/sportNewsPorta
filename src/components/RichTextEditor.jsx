import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";

export default function RichTextEditor({ value, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  return (
    <div className="border rounded">
      {/* TOOLBAR */}
      <div className="flex flex-wrap gap-2 p-2 border-b bg-gray-50">
        <button onClick={() => editor.chain().focus().toggleBold().run()} className="editor-btn">
          Bold
        </button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()} className="editor-btn">
          Italic
        </button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className="editor-btn">
          H2
        </button>
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className="editor-btn">
          • List
        </button>
        <button
          onClick={() => {
            const url = prompt("Masukkan URL");
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            }
          }}
          className="editor-btn"
        >
          Link
        </button>
      </div>

      {/* CONTENT */}
      <EditorContent
        editor={editor}
        className="p-4 min-h-[200px] prose max-w-none focus:outline-none"
      />
    </div>
  );
}
