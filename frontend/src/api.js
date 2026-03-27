import axios from "axios";

export const askAI = async (query) => {
  const res = await axios.post("http://127.0.0.1:8000/ask", {
    query: query,
  });
  return res.data;
};