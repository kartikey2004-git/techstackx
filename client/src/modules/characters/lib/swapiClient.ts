import axios from "axios";

const swapiClient = axios.create({
  baseURL: "https://swapi.info/api",
});

export default swapiClient;
