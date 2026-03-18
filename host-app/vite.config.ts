import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    react(),
    federation({
      name: "host",
      remotes: {
        remote_app: {
          type: "module",
          name: "remote_app",
          entry: "http://localhost:5174/assets/remoteEntry.js",
        },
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
});
