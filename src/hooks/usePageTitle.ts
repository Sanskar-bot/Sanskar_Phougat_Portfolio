import { useEffect } from "react";

/** Set the document title for a route (this app renders client-side only). */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
