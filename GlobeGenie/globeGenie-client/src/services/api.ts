import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchDestinations = async () => {
    const response = await api.get('/destinations');
    return response.data;
};

export const generateRoadmap = async (data: any) => {
    const response = await api.post('/itinerary/generate', data);
    return response.data;
};

export const sendChatMessage = async (message: string) => {
    const response = await api.post('/chat', { message });
    return response.data;
};

export const saveTrip = async (tripData: any, token: string) => {
    const response = await api.post('/trips', tripData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const fetchMyTrips = async (token: string) => {
    const response = await api.get('/trips', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export default api;
