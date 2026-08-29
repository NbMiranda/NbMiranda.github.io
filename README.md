# Portfólio — Nathan Barros Miranda

Site estático (HTML + CSS + JS puro, zero dependências). Pronto pra Cloudflare Pages.

## Arquivos
- `index.html` — estrutura da página
- `styles.css` — tema preto/vermelho, responsivo
- `main.js` — loader, partículas de fundo, typewriter, animações de scroll, jogo de reflexo

## Deploy no Cloudflare Pages
1. Sobe a pasta em um repositório Git (ou usa upload direto no dashboard).
2. Cloudflare Pages → Create project.
3. Build command: **deixe vazio**. Output directory: **`/`** (raiz).
4. Deploy.

## Formulário de contato
Usa [FormSubmit](https://formsubmit.co) — sem backend.

**Primeiro envio precisa de ativação:** envie uma mensagem de teste pelo site.
Você vai receber um e-mail do FormSubmit em `nathan.miranda@pedbot.com.br`
pedindo pra confirmar. Clique no link de confirmação e o formulário passa a
funcionar normalmente.

Para redirecionar o visitante a uma página própria depois do envio, adicione
dentro do `<form>` em `index.html`:

```html
<input type="hidden" name="_next" value="https://SEUDOMINIO.com/obrigado.html">
```

## Jogo
Reflex test em Canvas 2D. 30 segundos, alvos vermelhos valem 10 pontos,
dourados valem 50 e dão +2s. Combo sobe até x8 e quebra quando você erra
ou deixa um alvo sumir. Recorde salvo em `localStorage`.

## Editar conteúdo
- Telefone WhatsApp: procure por `5514997560495` no `index.html`
- Textos do typewriter: array `roles` em `main.js`
- Níveis das barras de skill: atributo `data-lvl` no `index.html`
