import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Un package-lock.json traîne dans C:\Users\zenbook ; sans cette ligne Turbopack
  // remonte jusque-là pour déterminer la racine du projet.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
};

export default nextConfig;
