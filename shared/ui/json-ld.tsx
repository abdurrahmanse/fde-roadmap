interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Safely embeds structured JSON-LD schema for search engines and AI crawlers. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
