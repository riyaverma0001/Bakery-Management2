// src/config.js

const devConfig = {
  API_URL: "http://localhost:4000",
};

const prodConfig = {
  API_URL: "http://localhost:4000",
};

const config = process.env.NODE_ENV === "production" ? prodConfig : devConfig;

export default config;