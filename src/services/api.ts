import axios from 'axios'

const PORT = process.env.PORT_SERVER || 3091;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

const URL = `${BASE_URL}:${PORT}`;

const api = axios.create({
    baseURL: URL
});

export default api;