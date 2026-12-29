import { NextResponse } from "next/server";

/**
 * Site fora do ar por decisão da dona do projeto (29/12/2026).
 * Nada foi apagado: para voltar ao ar, basta reverter este commit na main.
 */
const PAGE = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Lupa do Brasil: fora do ar</title>
</head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#fff;color:#1e293b">
<main style="padding:24px;text-align:center">
<h1 style="margin:0;font-size:24px;text-wrap:balance">Este site está fora do ar</h1>
</main>
</body>
</html>`;

export function proxy() {
  return new NextResponse(PAGE, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

export const config = {
  matcher: "/:path*",
};
