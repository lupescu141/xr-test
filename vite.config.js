import { defineConfig } from "vite";

export default defineConfig(({ command }) => {
  const isProd = command === "build";
  return {
    // here you can change all root/build destinations. NOTE the base needed!
    root: "",
    base: isProd ? "/~danielup/xr/week1/" : "/",
    build: {
      outDir: "dist",
      target: "esnext",
    },
  };
});
