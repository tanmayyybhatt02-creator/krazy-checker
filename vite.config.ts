import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: parseInt(process.env.PORT || "8080"),
    allowedHosts: true,
    headers: {
      "Bypass-Tunnel-Reminder": "true"
    },
    hmr: {
      overlay: false,
    },
    proxy: {
      '^/(login|upload|status|stop|download|active|user/stats|queue|check-channels|cooldown|admin|history|config|settings|send-to-chat|send-share-image|proxies|pastes|users|leaderboard|notifications|activity-feed|feed).*': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
}));
