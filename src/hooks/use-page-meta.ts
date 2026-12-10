import { useEffect } from "react";

interface PageMeta {
  title: string;
  description?: string;
}

/** Fallback description used when a page does not provide its own. */
const DEFAULT_DESCRIPTION =
  "Cobalt Row is a demo storefront for modern tech, apparel and homeware at fair, transparent prices.";

/** Updates the document title and description for the current page. */
export function usePageMeta({ title, description }: PageMeta): void {
  useEffect(() => {
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (meta === null) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description ?? DEFAULT_DESCRIPTION);
  }, [title, description]);
}
