// import axios from "axios";

// const BASE_URL = "http://127.0.0.1:8000";

// export const sendMessage = async (data) => {
// const response = await axios.post(`${BASE_URL}/chat/stream`, data);
// return response.data;
// };


export const sendMessageStream = async (data) => {
    return fetch("http://127.0.0.1:8000/chat/stream", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
};