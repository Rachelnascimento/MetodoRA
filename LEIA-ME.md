# Site Método RA: página inicial e diagnóstico

Esta pasta é o site pronto para publicar, feito a partir do protótipo aprovado em 28/12/2026.

## O que tem aqui

```
site-metodo-ra/
├── index.html          → Página inicial (capa, Você se reconhece?, O método, Histórias,
│                         Quem vai te acompanhar, Diagnóstico, Programa Signature, Dúvidas)
├── diagnostico.html    → Página própria do diagnóstico gratuito (só o formulário)
├── css/estilo.css      → Cores, fontes e tamanhos do site todo
├── js/diagnostico.js   → As 17 perguntas do diagnóstico e o envio das respostas
├── img/                → Capa, logo, fotos da Rachel e, em img/resultados, os antes e depois das alunas
└── LEIA-ME.md          → Este guia
```

## Como ver no seu Mac

Dê dois cliques em `index.html`. Ele abre no navegador como o site vai ficar,
no computador e no celular.

## Como mudar textos

Abra o `index.html` num editor de texto (por exemplo, o TextEdit em modo de texto
simples ou o VS Code) e troque o texto entre as marcações. Exemplo:

```html
<h3>Preciso fazer dieta?</h3>
<p>Não. O método trabalha...</p>
```

As perguntas do diagnóstico ficam no começo do arquivo `js/diagnostico.js`.
As cores ficam no começo do `css/estilo.css`.

## O que ainda falta preencher

1. **Botão "Entrar":** colocar o endereço da área da aluna (procure `<a href="#">Entrar</a>`).
2. **Para onde vão as respostas do diagnóstico:** no `js/diagnostico.js`, linha
   `const ENVIAR_RESPOSTAS_PARA = '';`. Enquanto estiver vazio, o formulário funciona
   mas não envia nada. Pode receber pelo Make (um "Custom webhook" que joga numa
   planilha do Google ou manda para o seu e-mail ou WhatsApp) ou pelo Formspree.
3. A frase "Acorda com a barriga e no final do dia a roupa aperta" ainda espera a sua confirmação.

## Como publicar

Este é um site simples (HTML, CSS e imagens), que funciona em qualquer hospedagem.

- **Netlify (mais fácil e gratuito para começar):** entre em app.netlify.com, crie a
  conta e arraste a pasta `site-metodo-ra` para a área "Deploy manually". Em segundos
  ele gera um endereço. Depois, em "Domain settings", ligue o seu domínio .com.br.
- **Com o Git e o GitHub:** coloque esta pasta num repositório e ligue o repositório
  ao Netlify, Vercel ou GitHub Pages. A cada mudança enviada, o site se atualiza sozinho.
- **Framer:** se preferir editar tudo visualmente, use esta pasta como modelo e
  remonte as páginas no Framer com os mesmos textos, imagens e cores.

## Cores e fonte da marca

- Fonte: Jost (Google Fonts)
- Creme `#F8F3EC` · Bege `#EADFD1` · Marrom `#3D2B1F` · Dourado dos títulos `#7D5E08`
  · Dourado claro do diagnóstico `#D4B06A`
