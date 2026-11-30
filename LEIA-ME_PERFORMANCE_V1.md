# Maelle Performance V1
- CSS Tailwind estático compilado com v4.1.10 (original CDN v3); variantes para loja, coleções, checkout e páginas institucionais. Validar visual antes de publicar, pois há diferenças entre versões.
- Imagens locais recomprimidas apenas quando menores, URLs e formatos mantidos para não quebrar referências no Supabase. Imagens remotas não alteradas.
- Lazy loading, prioridade e preload do hero de inverno; preconnect de fontes.
- Catálogo e campanha em paralelo na home, deduplicação de consultas públicas por página, checkout consulta somente ativos. Campos mantidos para preservar filtros e modal.
- Campanha solicitada mais cedo; não há garantia de eliminar CLS em rede lenta. Estado promocional continua vindo do Supabase.
- Cache estático Vercel; API sem cache. Labels de formulários associados quando identificáveis.
- Portes alinhados para valor pago zero (fallback 4,50), subtotal em cêntimos; checkout bloqueado até validar catálogo e campanha. API SumUp continua autoritativa, sem alteração de credenciais.
- Eventos locais maelle:conversion (PageView, ViewContent, AddToCart, InitiateCheckout, Purchase após PAID). Não enviam dados à Meta/Google; integração, consentimento e deduplicação de Purchase ainda necessários.
- Não executar SQL novo. Publicar primeiro em preview Vercel e testar mobile, desktop, filtros, ADM, campanha ativa/inativa, portes grátis/pagos, checkout, Apple Pay e confirmação. Repetir PageSpeed. Nenhum pagamento real ou teste visual de navegador foi realizado neste ambiente.
