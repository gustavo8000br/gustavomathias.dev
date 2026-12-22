import type { NextConfig } from "next";

/**
 * Export estático (ver ADR-0010): `next build` gera o site em `out/`, servido
 * como arquivos estáticos pela Cloudflare Pages, sem funções de servidor.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  // Sem servidor não há otimização de imagem sob demanda do `next/image`.
  images: { unoptimized: true },
};

export default nextConfig;
