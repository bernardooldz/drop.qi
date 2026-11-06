// Dados estruturados (schema.org) para buscadores.
// "<" vira <: conteúdo vindo da IA nunca consegue fechar o <script> e injetar HTML.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
