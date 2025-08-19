import axios from "axios";

const client = axios.create({
  baseURL: " https://api.openweathermap.org", // your API base
  timeout: 10000,
});

export default client;
