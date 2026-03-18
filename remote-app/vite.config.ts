import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "http://localhost:5174/",
  server: {
    port: 5174,
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
  preview: {
    port: 5174,
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
  plugins: [
    react(),
    federation({
      name: "remote_app",
      filename: "assets/remoteEntry.js",
      exposes: {
        "./Button": "./src/components/Button/index.tsx",
        "./store": "./src/store/counter.ts",
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "*",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "*",
        },
        zustand: { singleton: true },
      },
      dts: false,
      dev: true,
    }),
  ],
  build: {
    target: "esnext",
    modulePreload: false,
    assetsDir: "assets",
  },
});
