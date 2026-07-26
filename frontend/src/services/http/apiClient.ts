import axios from "axios";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://genz-coders.runasp.net/api",
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

export default apiClient;
