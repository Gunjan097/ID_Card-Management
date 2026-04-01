import { useCallback, useState } from "react";

export const useAsync = (initial = false) => {
  const [loading, setLoading] = useState(initial);

  const run = useCallback(async (task) => {
    setLoading(true);
    try {
      return await task();
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, run };
};
