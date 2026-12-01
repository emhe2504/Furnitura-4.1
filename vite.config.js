import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                home: resolve(__dirname, "index.html"),
                products: resolve(__dirname, "products.html"),
                news: resolve(__dirname, "news.html"),
                about: resolve(__dirname, "about.html"),
                ai: resolve(__dirname, "ai.html")
            }
        }
    }
})