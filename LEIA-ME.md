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
├── 404.html            → Página mostrada quando alguém abre um endereço que não existe
├── vercel.json         → Configuração da Vercel (endereços sem ".html" e cache das imagens)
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

## Como publicar na Vercel

1. Entre em vercel.com e faça login com a sua conta do GitHub.
2. Clique em **Add New… › Project** e escolha o repositório **MetodoRA** (clique em Import).
3. Na tela de configuração:
   - **Framework Preset:** Other
   - **Root Directory:** deixe como está (`./`)
   - **Build Command** e **Output Directory:** deixe em branco
4. Clique em **Deploy**. Em menos de um minuto a Vercel mostra o endereço do site
   (algo como `metodora.vercel.app`).
5. A cada nova versão enviada ao GitHub, a Vercel atualiza o site sozinha.

**Domínio próprio:** no projeto da Vercel, vá em **Settings › Domains**, digite o seu
domínio (ex.: `metodora.com.br`) e siga as instruções. No Registro.br, você troca os
servidores DNS ou adiciona o registro que a Vercel mostrar.

**Depois de ter o domínio:** troque `content="/img/capa.jpg"` por
`content="https://SEUDOMINIO/img/capa.jpg"` no `index.html` e no `diagnostico.html`,
para a foto aparecer quando alguém compartilhar o link no WhatsApp ou no Instagram.

## Cores e fonte da marca

- Fonte: Jost (Google Fonts)
- Creme `#F8F3EC` · Bege `#EADFD1` · Marrom `#3D2B1F` · Dourado dos títulos `#7D5E08`
  · Dourado claro do diagnóstico `#D4B06A`
