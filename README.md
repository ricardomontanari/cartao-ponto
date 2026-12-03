# Cartão Ponto

App web (PWA) para registrar ponto, horas extras, adicional noturno, DSR, adiantamento e salário estimado.
Site estático: sem build, sem dependências.

## Subir no Vercel

**Opção 1 — GitHub (recomendada, atualiza sozinha)**
1. Crie um repositório e envie estes arquivos.
2. Em vercel.com, clique em *Add New → Project* e importe o repositório.
3. *Framework Preset*: **Other**. Deixe build command e output directory em branco. Clique em *Deploy*.

**Opção 2 — Vercel CLI**
```
npm i -g vercel
cd cartao-ponto
vercel          # primeira vez: aceite as opções padrão (Framework: Other)
vercel --prod   # publica na URL final
```

## Instalar como app
- **Android (Chrome):** menu ⋮ → *Instalar app* / *Adicionar à tela inicial*.
- **iPhone (Safari):** botão compartilhar → *Adicionar à Tela de Início*.
- **PC (Chrome/Edge):** ícone de instalar na barra de endereço.

## Seus dados
- Ficam no **navegador de cada aparelho** (localStorage). Celular e PC **não sincronizam sozinhos**.
- Para levar os dados de um aparelho ao outro: aba **Config → Backup → Exportar**, copie o texto e cole em **Importar** no outro aparelho.
- Primeiro acesso: preencha a aba **Config** ou importe o arquivo `meus-dados-cartao-ponto.json` (abra o arquivo, copie o conteúdo e cole em Backup → Importar).
- O código publicado **não contém seu salário nem seus horários**: a URL do Vercel é pública, por isso os dados pessoais vão só no arquivo de backup.
