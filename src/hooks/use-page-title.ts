import { useEffect } from "react";
import { SITE_NAME } from "@/config/site";

export function usePageTitle(page: string | null, description?: string) {
  useEffect(() => {
    document.title = page ? `${page} | ${SITE_NAME}` : `${SITE_NAME} | Heritage Resort`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [page, description]);
}
