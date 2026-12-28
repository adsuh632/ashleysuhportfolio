import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The footer's "Last updated" date: the day this build was made, so it moves on with every deploy.
const updated = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Detroit" }).format(new Date()); // YYYY-MM-DD

export default defineConfig({
  plugins: [react()],
  define: { __UPDATED__: JSON.stringify(updated) },
  build: { chunkSizeWarningLimit: 2000 },
});
