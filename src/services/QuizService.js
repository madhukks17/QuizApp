import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

export const getAllQuestions = () => {
    return axios.get(`${BASE_URL}/question/allQuestions`);
}

export const addQuestion = (question) => {
    return axios.post(`${BASE_URL}/question/add`, question);
}