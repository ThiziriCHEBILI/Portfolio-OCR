import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          setError(true);
          return;
        }
        const json = await response.json();
        setData(json);
      } catch (err) {
        console.error(err);
        setError(true);
      }
    }
    loadData();
  }, [url]);

  return { data, error };
}

export default useFetch;
