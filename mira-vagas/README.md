# Mira Dev
[Abrir painel](https://kalebreus.github.io/portifolio/mira-vagas/)

O GitHub Actions executa coleta.py a cada 24 horas, às 09h17 UTC (06h17 em Brasília), sujeito à fila do GitHub. Também aceita execução manual em Actions → Mira Dev - atualizar vagas. A coleta lê os anúncios públicos de Canonical, Datadog, Elastic, GitLab, Stripe, Stone, Wellhub, VTEX e Wildlife Studios no Greenhouse. Se uma consulta falhar, mantém os últimos dados daquela empresa e sinaliza a falha. O painel consulta o JSON da main ao abrir e a cada 15 minutos. Na ausência da fonte principal, usa a cópia do último deploy. A data do anúncio usa a primeira publicação ou a atualização disponível.

Filtros, salvas e candidaturas ficam no navegador. Marcar uma candidatura apenas registra o envio feito por você. Os portais adicionais abrem buscas externas.

## n8n opcional
Importe mira.json. No nó Filtrar, edite rotina com cargo, local e modalidade. Publique e cole a URL de produção do Webhook em Configurar n8n. O webhook recebe três campos via formulário POST. A origem permitida é https://kalebreus.github.io. Em outro domínio, ajuste Allowed Origins. Mantenha a URL fora do repositório. CORS não autentica chamadas.

Às 8h de Brasília o fluxo consulta a base e registra em Executions os anúncios que não estavam na seleção anterior. A primeira execução inclui todos os compatíveis. O estado é persistido em execuções de produção bem-sucedidas. Para receber avisos, conecte seu canal de preferência após Filtrar na rota agendada. Nenhuma mensagem é enviada por padrão.

Para rodar localmente, use python3 -m http.server 8000 nesta pasta. Para atualizar a cópia local, execute python3 coleta.py.
