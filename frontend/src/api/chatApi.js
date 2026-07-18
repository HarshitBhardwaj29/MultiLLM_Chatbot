import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const sendMessage = async (data) => {
const response = await axios.post(`${BASE_URL}/chat`, data);
return response.data;
};
