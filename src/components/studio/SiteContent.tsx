// Adapted from LC Inmobiliaria's SiteContent provider and visual field components.
import {
  createContext,
  createElement,
  useContext,
  type ComponentType,
  type ElementType,
  type ReactNode,
} from "react";
import type { PageContent } from "@/lib/studio/model";

const Context = createContext<PageContent>({ values: {}, editing: false });
export function withCms<P extends object>(Page: ComponentType<P>) {
  return function CmsPage({
    cmsContent,
    ...props
  }: P & { cmsContent?: PageContent }) {
    return (
      <Context.Provider value={cmsContent || { values: {}, editing: false }}>
        <Page {...(props as P)} />
      </Context.Provider>
    );
  };
}
export function CmsText({
  as,
  field,
  kind = "text",
  linkField,
  children,
  ...props
}: {
  as: ElementType;
  field: string;
  kind?: "text" | "seo";
  linkField?: string;
  children?: ReactNode;
  [key: string]: any;
}) {
  const { values, editing } = useContext(Context);
  const href = linkField ? (values[linkField] ?? props.href) : props.href;
  return createElement(
    as,
    {
      ...props,
      ...(href !== undefined ? { href } : {}),
      ...(editing
        ? {
            "data-cms-key": field,
            "data-cms-kind": kind,
            ...(linkField ? { "data-cms-link": linkField } : {}),
          }
        : {}),
    },
    values[field] ?? children,
  );
}
export function CmsMedia({
  as,
  field,
  kind = "image",
  altField,
  posterField,
  ...props
}: {
  as: ElementType;
  field: string;
  kind?: "image" | "video";
  altField?: string;
  posterField?: string;
  [key: string]: any;
}) {
  const { values, editing } = useContext(Context);
  return createElement(as, {
    ...props,
    src: values[field] ?? props.src,
    ...(altField ? { alt: values[altField] ?? props.alt } : {}),
    ...(posterField ? { poster: values[posterField] ?? props.poster } : {}),
    ...(editing
      ? {
          "data-cms-key": field,
          "data-cms-kind": kind,
          ...(altField ? { "data-cms-alt": altField } : {}),
          ...(posterField ? { "data-cms-poster": posterField } : {}),
        }
      : {}),
  });
}
export function CmsBackground({
  field,
  src,
  ...props
}: {
  field: string;
  src: string;
  [key: string]: any;
}) {
  const { values, editing } = useContext(Context),
    image = values[field] ?? src;
  return (
    <div
      {...props}
      style={{
        ...props.style,
        backgroundImage: `url(${JSON.stringify(image)})`,
      }}
      {...(editing
        ? {
            "data-cms-key": field,
            "data-cms-kind": "image",
            "data-cms-src": image,
          }
        : {})}
    />
  );
}

// An optional institutional video is separate from the EasyBroker property videos.
export function CmsEditorialVideo({ field }: { field: string }) {
  const { values, editing } = useContext(Context);
  const src = values[field];
  if (!src && !editing) return null;
  return (
    <section className="container" style={{ paddingBlock: 24 }}>
      <video
        controls
        preload="metadata"
        src={src || undefined}
        poster={values[`${field}.poster`] || undefined}
        style={{
          width: "100%",
          aspectRatio: "16 / 9",
          background: "#152e28",
          objectFit: "contain",
        }}
        {...(editing
          ? {
              "data-cms-key": field,
              "data-cms-kind": "video",
              "data-cms-poster": `${field}.poster`,
            }
          : {})}
      />
      <CmsText as="p" field={`${field}.caption`}>
        {editing ? "Descripción del vídeo" : ""}
      </CmsText>
    </section>
  );
}
