import axios from "axios";

const api = axios.create({
  baseURL: "http://54.156.89.186:5000/api",  // ✅ correct
});

export default api;   // <-- ✅ ADD THIS LINE
