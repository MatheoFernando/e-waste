// app.config.ts
import { defineConfig } from "@tanstack/start/config";
import tailwindcss from "@tailwindcss/vite";
var app_config_default = defineConfig({
  appDirectory: "src",
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
});
export {
  app_config_default as default
};
