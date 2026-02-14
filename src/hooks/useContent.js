import { useCallback, useEffect, useState } from "react";
import { getContent } from "../services/contentService.js";

const useContent = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadContent = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getContent();
      setContent(data);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to load content right now.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  return { content, loading, error, reload: loadContent };
};

export default useContent;
