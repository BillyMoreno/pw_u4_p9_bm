const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      "/api": {
        target: "http://localhost:8081",
        changeOrigin: true,
        pathRewrite: {
          "^/api": "/api/v1", // Ajusta según tu backend
        },
        // Headers para desarrollo
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
        // Para evitar problemas CORS durante desarrollo
        onProxyReq: (proxyReq, req, res) => {
          // Agregar token simulado si no existe
          if (!proxyReq.getHeader("Authorization")) {
            proxyReq.setHeader(
              "Authorization",
              "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJtYXRyaWN1bGEtYXV0aCIsInN1YiI6ImFkbWluIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzM4NzY4MDAwLCJleHAiOjE3Mzg3NzE2MDB9.fake-token-for-development"
            );
          }
        },
      },
    },
  },
});