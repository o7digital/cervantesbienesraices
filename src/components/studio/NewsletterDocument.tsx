// The interactive document editor is adapted from Suites Mine's NewsletterDocumentEditor.
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";
import {
  newsletterParagraphs,
  sanitizeNewsletterHtml,
  type Campaign,
} from "@/lib/studio/marketing";

export default function NewsletterDocument({
  campaign,
  onChange,
}: {
  campaign: Campaign;
  onChange: (patch: Partial<Campaign>) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        link: {
          openOnClick: false,
          defaultProtocol: "https",
          protocols: ["https"],
        },
      }),
    ],
    content: campaign.bodyHtml
      ? sanitizeNewsletterHtml(campaign.bodyHtml)
      : newsletterParagraphs(campaign.body),
    editorProps: {
      attributes: {
        class: "newsletter-doc-prose",
        "aria-label": "Documento de newsletter",
      },
    },
    onUpdate: ({ editor: current }) =>
      onChange({
        bodyHtml: current.getHTML(),
        body: current.getText({ blockSeparator: "\n\n" }),
      }),
  });
  useEffect(() => {
    if (!editor) return;
    editor.commands.setContent(
      campaign.bodyHtml
        ? sanitizeNewsletterHtml(campaign.bodyHtml)
        : newsletterParagraphs(campaign.body),
      { emitUpdate: false },
    );
  }, [campaign.id, editor]);
  if (!editor) return <p>Cargando el editor de documento…</p>;
  const chain = () => editor.chain().focus();
  return (
    <div className="newsletter-document">
      <div className="newsletter-tools" aria-label="Formato de texto">
        <button
          type="button"
          title="Deshacer"
          onClick={() => chain().undo().run()}
        >
          ↶
        </button>
        <button
          type="button"
          title="Rehacer"
          onClick={() => chain().redo().run()}
        >
          ↷
        </button>
        <button
          type="button"
          title="Negrita"
          onClick={() => chain().toggleBold().run()}
        >
          <b>B</b>
        </button>
        <button
          type="button"
          title="Cursiva"
          onClick={() => chain().toggleItalic().run()}
        >
          <i>I</i>
        </button>
        <button
          type="button"
          title="Subrayado"
          onClick={() => chain().toggleUnderline().run()}
        >
          <u>U</u>
        </button>
        <button
          type="button"
          title="Encabezado"
          onClick={() => chain().toggleHeading({ level: 2 }).run()}
        >
          H2
        </button>
        <button
          type="button"
          title="Lista con viñetas"
          onClick={() => chain().toggleBulletList().run()}
        >
          • Lista
        </button>
        <button
          type="button"
          title="Lista numerada"
          onClick={() => chain().toggleOrderedList().run()}
        >
          1. Lista
        </button>
        <button
          type="button"
          title="Añadir enlace"
          onClick={() => {
            const link = window.prompt("Enlace HTTPS");
            if (link && /^https:\/\//i.test(link))
              chain().extendMarkRange("link").setLink({ href: link }).run();
          }}
        >
          Enlace
        </button>
      </div>
      <div className="newsletter-paper">
        <header>
          <img src="/images/logo.png" alt="Cervantes Bienes Raíces" />
          <h2>{campaign.headline}</h2>
          <p>{campaign.preheader}</p>
        </header>
        {campaign.heroImage && /^https:\/\//i.test(campaign.heroImage) && (
          <img className="newsletter-hero" src={campaign.heroImage} alt="" />
        )}
        <EditorContent editor={editor} />
        {campaign.cta && (
          <div className="newsletter-doc-cta">{campaign.cta}</div>
        )}
        <div className="newsletter-document-events">
          {campaign.events.map((event) => (
            <article key={event.id}>
              {event.imageUrl && /^https:\/\//i.test(event.imageUrl) && (
                <img src={event.imageUrl} alt="" />
              )}
              <h3>{event.title || "Nuevo evento"}</h3>
              <p>{event.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
