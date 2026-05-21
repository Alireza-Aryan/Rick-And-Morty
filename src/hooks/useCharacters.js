import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function useCharacters(query, url) {
  const [characters, setCharacters] = useState([]);
  const [isloding, setIsLoding] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    async function getData() {
      try {
        setIsLoding(true);
        const { data } = await axios.get(`${url}=${query}`, { signal });
        setCharacters(data.results.slice(0, 10));
      } catch (err) {
        setCharacters([]);
        if (!axios.isCancel()) {
          toast.error(err.response.data.error);
        }
      } finally {
        setIsLoding(false);
      }
    }
    getData();

    return () => {
      controller.abort();
    };
  }, [query, url]);
  return { characters, isloding };
}
