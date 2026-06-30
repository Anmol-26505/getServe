import axios from "axios";

const API = "https://randomuser.me/api/?results=100";

export const getProviders = async () => {
    const response = await axios.get(API);
    return response.data.results;
};