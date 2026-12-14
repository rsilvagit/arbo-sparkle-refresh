# Princípios e padrões para monitoramento de disponibilidade mais confiável

Referência para o agente/time WeAds. Vale para qualquer site, independente de hospedagem. Não descreve implementação; só o que um monitor confiável deve garantir.

## Por que existe este documento

Num caso real (Arbo, nov/2026), um monitor com **um único ponto de medição**, que gravava **só o tempo total**, registrou 23 quedas em 8 dias. Tráfego real (GA4 e Google Ads) e um acesso manual mostraram que o site abria normalmente nas mesmas janelas. Com os dados guardados não foi possível dizer se a falha era do site, do DNS, da hospedagem ou do próprio ponto de medição.

## Princípios

1. **Um ponto de medição é uma hipótese, não uma medição.** Só afirmar "site fora do ar" com concordância de pontos independentes (provedores e redes diferentes).
2. **Uma falha precisa dizer onde falhou.** Separar DNS, conexão TCP, TLS, primeiro byte e conteúdo. Cada etapa tem um responsável diferente.
3. **Medir o ponto de medição.** Rodar, na mesma rodada, controles estáveis (ex.: buscadores, grandes provedores). Se o controle falha junto, a falha é da rede do ponto.
4. **Guardar também o que deu certo.** Sem as checagens ok não existe baseline para reconhecer lentidão antes da queda.
5. **Confirmar rápido, alertar com critério.** Falha só conta depois de reenvios curtos e consecutivos, não de uma tentativa isolada.
6. **Não confundir frequência com duração.** Com checagem horária, toda queda parece durar um número inteiro de horas. Reportar a duração como intervalo.
7. **Dizer o que se sabe e o que não se sabe.** Todo incidente leva um nível de confiança. Nunca afirmar causa raiz sem evidência.
8. **Fuso horário explícito.** Guardar em UTC e informar o fuso ao relatar. Ao cruzar com outras fontes (GA4, Ads), conferir o fuso de cada uma.

## Padrões recomendados

**Sondas**
- Sempre testar **IPv4 e IPv6 em separado** (e registrar qual família foi usada).
- Testar também **direto pelo IP de destino** (sem DNS) além de pelo nome. A diferença entre os dois separa problema de DNS de problema de conexão/hospedagem.
- Medir **DNS em mais de um resolvedor**, incluindo o servidor autoritativo do domínio.
- Validar **conteúdo**, não só o código 200 (trecho esperado e tamanho próximo do normal).
- Gravar cabeçalhos úteis da resposta (servidor, CDN/ponto de atendimento, identificador da requisição) para uso em suporte de terceiros.

**Decisão**
- **Quórum:** alerta de "fora do ar" só com 2 ou mais pontos independentes em falha. Com um ponto, o estado máximo é "falha do ponto de medição".
- **Confirmação:** reenvios em segundos, depois falhas consecutivas; recuperação também exige consecutivas. Evita alerta e "voltou" por oscilação.
- **Frequência:** de 1 a 5 minutos para sites que importam; horária deixa a medição grosseira demais.
- **Estados distintos**, para não misturar causas: fora do ar; degradado em uma só família de IP; suspeita de DNS; falha do ponto; rede do ponto com problema.

**Investigação**
- Na **primeira falha confirmada**, coletar automaticamente evidência (consultas DNS, teste de conexão e TLS por IP, rota até o destino) e anexar ao incidente. Quedas intermitentes terminam sozinhas e não dá para investigar depois.
- Cruzar a janela do incidente com **tráfego real** quando existir (analytics, anúncios). Visitantes normais durante a janela rebaixam a confiança do incidente. Em sites de pouco tráfego, isso só descarta "fora para todos", não "fora para alguns".

**Comunicação**
- Alerta ao cliente com: pontos afetados e pontos ok, etapa que falha, família de IP, confiança, o que sabemos, o que não sabemos e o próximo passo.
- Disponibilidade reportada só com incidentes de confiança média ou alta; os de baixa confiança aparecem separados como "não confirmados".
- Preferir "não conseguimos reproduzir a partir de X" a "o site está normal". Preferir "indício de Y" a "a causa é Y".

**Higiene**
- Publicar os IPs de saída e o User-Agent do monitor para o cliente poder liberar em firewall.
- Registrar qual User-Agent e qual resolvedor foram usados em cada checagem.
- Reter dados brutos por tempo suficiente para reanálise (sugestão: 90 dias) e agregados por mais tempo.

## Regras de conduta do agente

1. Toda conclusão cita de qual ponto de medição e de qual etapa veio.
2. Se faltar dado (tempos por etapa, segundo ponto, controles), dizer o que falta e como obtê-lo, em vez de supor.
3. Separar sempre: **confirmado**, **indício**, **hipótese**.
4. Registrar cada reanálise com data, fuso e versão das regras.

## Como saber se o monitor melhorou

- Alertas ao cliente depois reclassificados como falso positivo: poucos.
- Incidentes com etapa de falha identificada: a grande maioria.
- Em um incidente real, dá para responder sem novo teste: onde falhou, em quais pontos, em qual etapa e com qual confiança.
