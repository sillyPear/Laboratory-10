import { useState, useEffect } from "react";
export default function useRequest(loader, key) {
  const [result, setResult] = useState({
    status: "idle",
    data: null,
    error: "",
  });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setResult({ status: "loading", data: null, error: "" });
    loader(key, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted)
          setResult({ status: "success", data, error: "" });
      })
      .catch((error) => {
        if (!controller.signal.aborted && error.name !== "AbortError")
          setResult({ status: "error", data: null, error: error.message });
      });
    return () => controller.abort();
  }, [loader, key, retry]);
  return { ...result, onRetry: () => setRetry((n) => n + 1) };
}
