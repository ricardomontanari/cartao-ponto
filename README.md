# Cartão Ponto (com login e sincronização)

App web instalável (PWA) para registrar ponto, horas extras, adicional noturno, DSR, adiantamento e salário estimado.
Os dados sincronizam entre celular e PC por meio de um banco Redis (Upstash) e uma senha única.

## 1. Publicar no Vercel
**GitHub (recomendado):** crie um repositório com o conteúdo desta pasta → vercel.com → *Add New → Project* → importe o repositório → *Framework Preset: Other* → *Deploy*.
**Terminal:** `npm i -g vercel`, entre na pasta, rode `vercel` e depois `vercel --prod`.

## 2. Criar o banco (grátis)
No projeto da Vercel: **Storage → Create Database → Upstash for Redis** (Marketplace) → escolha o plano gratuito → **Connect to Project**.
As variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` (ou `UPSTASH_REDIS_REST_*`) são criadas automaticamente.

## 3. Definir a senha
**Settings → Environment Variables**, adicione:
- `APP_PASSWORD` = a senha que você vai digitar no app (use uma forte)
- `TOKEN_SECRET` = texto aleatório longo. Para gerar: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## 4. Refazer o deploy
**Deployments → ⋯ → Redeploy** (as variáveis só valem depois disso).

## 5. Usar
1. Abra o site → aba **Config → Conta e sincronização** → digite a senha → **Entrar**.
2. No primeiro aparelho: **Backup → Importar** (cole o conteúdo de `meus-dados-cartao-ponto.json`). Os dados sobem para o banco.
3. No outro aparelho: só **Entrar**. Os dados chegam sozinhos.
4. Instalar como app: Android (Chrome) menu ⋮ → *Instalar app*; iPhone (Safari) compartilhar → *Adicionar à Tela de Início*; PC (Chrome/Edge) ícone de instalar na barra de endereço.

## Banco de dados na tela Hoje
- A tela **Hoje** mostra o estado do banco: *Conectado* (logado), um campo de senha (banco pronto) ou *Indisponível* (faltam os passos 2 a 4).
- O botão grande **Registrar ponto** grava o horário do momento no próximo campo do turno (entrada, saída p/ janta, volta, saída) e tem **Desfazer**.
- Em **Config → Versões salvas na nuvem** ficam até 30 cópias automáticas (no máximo 1 por hora). **Restaurar** devolve o app àquela versão, inclusive apagando o que foi lançado depois.
- Para conferir se o banco está certo, abra `/api/status` no seu endereço: deve mostrar `{"ok":true}`.

## Como funciona
- Cada dia e a configuração têm data de alteração; ao sincronizar, vale o mais recente (dias diferentes editados em aparelhos diferentes se juntam, nada se perde).
- Sem internet o app funciona e sincroniza quando voltar (ao abrir o app ou tocar em *Sincronizar agora*).
- A senha gera um token válido por 90 dias, guardado só no navegador. Após 10 tentativas erradas, o login trava por 15 minutos.
- Os dados ficam no seu banco Upstash (salário e horários em JSON). O código publicado não contém dados pessoais.
- Sem a configuração dos passos 2 a 4, o app continua funcionando só localmente.
