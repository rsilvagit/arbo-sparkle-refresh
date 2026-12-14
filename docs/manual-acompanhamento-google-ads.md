# Manual de acompanhamento — Google Ads da Arbo

Conta **191-137-0332 (Rafael - Arbo)** · Campanha ativa: **[Search] Poda e Remoção de Árvores**

Objetivo: acompanhar à mão, toda semana, o desempenho e a evolução da campanha, dos grupos de anúncios e dos anúncios. Responde a quatro perguntas:

1. Quantos leilões eu perdi por limite de orçamento?
2. Em quantos leilões eu entrei?
3. Em que posição apareci?
4. Quanto vou gastar e converter nas próximas semanas?

> Os nomes de menus e colunas estão como aparecem no Google Ads em português. Alguns rótulos mudam levemente entre contas e versões. Se não achar um nome exato, procure em "Colunas > Modificar colunas" pela palavra-chave.

---

## 1. Conceitos que você precisa saber

| Termo | O que é |
|---|---|
| **Leilão** | A cada busca relevante, o Google faz um leilão entre os anunciantes. Você só aparece (gera 1 impressão) se ganhar. |
| **Limitação de crédito** | Na prática, é a **limitação de orçamento**: a campanha gastou o limite diário e o Google parou de entrar em leilões. É diferente de "classificação" (perdeu porque o anúncio ficou mal posicionado). Se a dúvida for saldo ou cartão, veja **Faturamento > Resumo**. |
| **Parcela de impressões** (Search IS) | % dos leilões elegíveis em que seu anúncio apareceu. |
| **Perdida por orçamento** | % dos leilões elegíveis que você perdeu porque o orçamento acabou. |
| **Perdida por classificação** | % dos leilões elegíveis que você perdeu porque o Ad Rank (lance × Índice de Qualidade) foi baixo. |
| **Ad Rank** | Quem aparece primeiro e por quanto. Depende de lance, qualidade do anúncio, da palavra-chave e da página, e de extensões. |

Regra de ouro: **Parcela de impressões + Perdida por orçamento + Perdida por classificação = 100%.**

---

## 2. Montar a visão de acompanhamento (faça uma vez)

1. **Campanhas > Campanhas**.
2. Clique em **Colunas > Modificar colunas** e adicione, em categorias diferentes:
   - **Desempenho:** Cliques, Impr., CTR, CPC méd., Custo.
   - **Conversões:** Conversões, Taxa de conv., Custo / conv.
   - **Estatísticas de concorrência:** *Parc. de impr. da rede de pesquisa*, *Parc. impr. perdida (class.)*, *Parc. impr. perdida (orç.)*, *Parc. de impr. na parte superior* e *na posição superior absoluta* (e as respectivas "Taxa de impr. na parte superior / superior absoluta").
   - **Índice de qualidade** (só aparece em Palavras-chave): Índice de qualidade, CTR previsto, Relevância do anúncio, Experiência na página de destino.
3. Clique em **Salvar** para guardar o conjunto de colunas e reutilizá-lo.
4. No seletor de datas, use sempre **Personalizado** com o botão **Comparar > Período anterior**. Ele compara com um período da mesma duração imediatamente anterior.
5. Desmarque o filtro de status se precisar ver itens pausados.

Onde cada informação aparece:

| Dado | Campanha | Grupo de anúncios | Anúncio | Palavra-chave |
|---|---|---|---|---|
| Cliques, Impr., Custo, Conv., CPA | Sim | Sim | Sim | Sim |
| Parcela de impr. e perdida por **classificação** | Sim | Sim | **Não** | Sim |
| Perdida por **orçamento** | Sim | Normalmente `—` | **Não** | `—` |
| Posição (topo da página / topo absoluto) | Sim | Sim | **Não** | Sim |
| Índice de Qualidade | Não | Não | Não | **Sim** |
| Ad strength e desempenho dos textos | Não | Não | **Sim** | Não |

Por que perdida por orçamento só vale na campanha: o orçamento pertence à campanha, não ao grupo. Se a coluna mostrar `—` num grupo, é esperado. Para entender o efeito do orçamento em um grupo, use a perda da campanha como pano de fundo.

---

## 3. Quanto % dos leilões perdi por limite de orçamento?

**Onde ver:** Campanhas > Campanhas > coluna **Parc. impr. perdida da rede de pesquisa (orç.)**. Se a campanha também mostrar o selo vermelho **"Limitada pelo orçamento"** na coluna Status, o Google confirma o problema.

**Como ler:**

| Perdida por orçamento | Leitura | Ação |
|---|---|---|
| até 10% | Orçamento adequado | Nada |
| 10–25% | Limitação leve | Observar; avaliar aumento se o CPA estiver bom |
| acima de 25% | Limitação forte, demanda sobrando | Aumentar orçamento, se o CPA estiver dentro da meta |

Exemplo real da campanha (12–19/nov/2026): **49,42% perdida por orçamento** (era ~2% na semana anterior). Isso significa que, de cada 100 leilões elegíveis, ~49 foram perdidos só porque o dinheiro do dia acabou.

---

## 4. Em quantos leilões eu participei?

O Google **não mostra o número de leilões** diretamente. Duas formas de estimar:

**A) Leilões ganhos** (exato): é o número de **Impressões**.

**B) Leilões elegíveis** (estimativa):

```
leilões elegíveis ≈ Impressões ÷ Parcela de impressões
```

Exemplo (12–19/nov/2026): Impr = 406 e Parcela de impressões = 22,57%:

```
leilões elegíveis ≈ 406 ÷ 0,2257 ≈ 1.799
perdidos por orçamento     ≈ 1.799 × 49,42% ≈ 889
perdidos por classificação ≈ 1.799 × 28,01% ≈ 504
ganhos (impressões)        = 406      → 406 + 889 + 504 = 1.799
```

Faça o mesmo cálculo por **grupo de anúncios** usando a Parcela de impressões do grupo. Para a perda por orçamento no grupo, use a proporção da campanha como aproximação.

Para saber **contra quem** perdeu, use **Insights e relatórios > Informações do leilão**:
- **Parcela de impressões:** sua x concorrentes.
- **Taxa de sobreposição:** com que frequência o concorrente aparece junto com você.
- **Taxa de posição superior:** com que frequência ele ficou acima de você.
- **Parcela de superação:** com que frequência você ficou acima dele (ou ele nem apareceu).

Fonte de verdade: os dados de leilão são amostras agregadas pelo Google. Use para tendência, não como contagem exata.

---

## 5. Em que posição meu anúncio apareceu?

O Google **não tem mais "posição média"**. Use:

| Métrica | Significado |
|---|---|
| **Taxa de impr. na parte superior** | % das suas impressões que apareceram acima dos resultados orgânicos. |
| **Taxa de impr. na posição superior absoluta** | % das suas impressões que foram o **primeiro** anúncio da página. |
| **Parc. de impr. na parte superior** | % das impressões possíveis no topo que você obteve. |
| **Parc. de impr. na posição superior absoluta** | Idem, para o 1º lugar. |
| **Informações do leilão** | Compara você x concorrentes (taxa de posição superior, topo absoluto, superação). |

Para um anúncio específico, não há posição por anúncio. Veja por **grupo** ou por **palavra-chave** (guia Palavras-chave com as colunas acima).

Para investigar uma busca específica: **Ferramentas > Diagnóstico e visualização de anúncios**. Digite a busca, local e dispositivo, e o Google explica por que o anúncio não apareceu (classificação baixa, grupo duplicado etc.).

---

## 6. Análise por nível

### 6.1 Campanha (visão semanal)
Preencha toda semana (ou use a planilha `Arbo_GoogleAds_Monitoramento.xlsx`, aba **Registro**):

| Métrica | Onde |
|---|---|
| Custo, Conversões, Custo / conv. | Colunas padrão |
| Parcela de impr., perdida (orç.), perdida (class.) | Estatísticas de concorrência |
| Status | Coluna Status ("Limitada pelo orçamento"?) |
| CPC méd. e Taxa de conv. | Desempenho |

Ponto de atenção: **CPC subindo sem conversões subirem junto** indica que o CPA desejado está folgado demais.

### 6.2 Grupo de anúncios
**Campanhas > Grupos de anúncios**. Compare grupos entre si: custo, conversões, CPA e perda por classificação. Questões:
- Qual grupo concentra o gasto? (hoje: Poda e Remoção, ~42%)
- Algum grupo gasta sem converter? (CPA acima de R$ 45 ou 0 conv. com custo relevante)
- Algum grupo tem 0 impressões? Veja o status das palavras-chave ("Baixo volume de pesquisas" nem entra no leilão).

### 6.3 Anúncio
**Campanhas > Anúncios**. Colunas úteis: Cliques, Impr., CTR, CPC méd., Custo, Conv., Custo / conv., **Ad strength**.

Para ver o desempenho de cada título e descrição: na linha do anúncio, clique em **Mais detalhes dos recursos**. Há também a guia **Combinações**.

Para teste A/B entre dois anúncios do mesmo grupo:
- Compare só depois de ~30 cliques ou ~10 conversões por anúncio.
- Compare períodos iguais e sem mudar nada no meio.
- Anúncio novo costuma receber menos impressões no começo.

### 6.4 Palavras-chave e termos de pesquisa
- **Palavras-chave:** veja Status ("Qualificada (limitada)", "Baixo volume de pesquisas") e as colunas de Índice de Qualidade.
- **Termos de pesquisa** (Insights e relatórios): o que as pessoas realmente digitaram. Use semanalmente para achar termos irrelevantes e adicionar negativas.
- Só 10 a 20% dos termos costumam aparecer com texto; o resto fica no grupo "outros termos".

---

## 7. Previsão de gastos futuros

### 7.1 Limite mecânico (o mais importante)

```
gasto máximo no mês ≈ orçamento diário × 30,4
```

O Google pode gastar até 2× o orçamento em um dia, mas fecha o mês no limite acima.

| Orçamento diário | Gasto máximo mensal |
|---|---|
| R$ 30 | ~R$ 912 |
| R$ 40 | ~R$ 1.216 |
| R$ 50 | ~R$ 1.520 |

### 7.2 Ritmo real (run-rate)
```
gasto/dia = custo dos últimos 7 a 14 dias ÷ nº de dias
gasto previsto no mês = gasto/dia × dias restantes + gasto acumulado
```
Se o gráfico mostrar dias com gasto zero (faixas cinza), calcule a média só dos dias ativos e multiplique pelos dias ativos que restam. Verifique em Campanhas > Configurações se existe **programação de anúncios**.

### 7.3 Conversões esperadas
```
conversões previstas = gasto previsto ÷ custo por conversão
```
Use o custo por conversão (CPA) dos últimos 14 a 30 dias. Ao aumentar o orçamento, use um **CPA marginal** mais alto que o médio (as impressões extras tendem a ser mais caras), por exemplo 1,2 a 1,6 vezes o CPA atual.

Exemplo (CPA atual R$ 21,5): R$ 30 → R$ 40/dia:
- Gasto extra ≈ R$ 304/mês
- Conversões extras ≈ R$ 304 ÷ R$ 25–35 = **+9 a 12/mês**

### 7.4 Ferramentas do próprio Google
- **Ferramentas > Planejamento > Planejador de desempenho:** projeta cliques, conversões e custo para um orçamento ou CPA alvo.
- **Simulador de orçamento / lance:** em campanhas limitadas por orçamento, aparece um ícone de simulação ao lado do orçamento ou do CPA. Mostra a estimativa de cliques e conversões se mudar o valor.
- Trate sempre como **estimativa**: amostras pequenas (poucas conversões) tornam a previsão pouco precisa.

---

## 8. Rotina semanal (15 minutos)

1. Data: **últimos 7 dias, comparar com período anterior**.
2. **Campanha:** custo, conversões, CPA, CPC, Parcela de impr., perdida por orçamento, perdida por classificação, status.
3. **Grupos:** quem gastou e converteu; algum com 0 impressões ou CPA alto.
4. **Anúncios:** Ad strength; comparar versões do teste A/B se houver amostra.
5. **Palavras-chave:** status e Índice de Qualidade das que mais gastam.
6. **Termos de pesquisa:** negativar termos irrelevantes.
7. **Recomendações:** confirmar que a **aplicação automática** segue desligada (Recomendações > Configurações de aplicação automática: 0 de 7 e 0 de 14).
8. Registrar tudo na planilha de acompanhamento.

---

## 9. Semáforo de decisão

| Sinal | Significado | Ação |
|---|---|---|
| Perdida por orçamento > 25% e CPA ≤ meta | Demanda sobrando | Subir orçamento |
| Perdida por classificação > 40% | Ad Rank baixo | Melhorar RSA/Índice de Qualidade; rever CPA desejado |
| CPA > R$ 45 por 7 dias seguidos | Alarme da conta | Reverter o último ajuste (CPA ou orçamento) |
| CPC sobe e conversões não | Lances caros demais | Baixar o CPA desejado (ex.: R$ 35 → R$ 28–30) |
| Grupo com custo e 0 conversões após ~15–20 cliques | Tráfego fraco | Revisar palavras, negativar termos, ou pausar |
| Palavra com "Baixo volume de pesquisas" | Não entra no leilão | Trocar por termo com mais demanda ou aceitar |
| Conversões "pendentes" nos últimos dias | Atraso de atribuição | Não decidir com dados dos últimos 2–3 dias |

---

## 10. Cuidados para não tirar conclusões erradas

- **Mude uma coisa por vez** (CPA, orçamento, anúncio). Senão não dá para saber o que causou o resultado.
- **Dê tempo.** Depois de mudar a estratégia de lances, o Google leva alguns dias para reaprender.
- **Amostra pequena engana.** 13 conversões em 8 dias é pouco; uma variação de 2 conversões muda o CPA bastante.
- **Compare períodos de mesma duração e com os mesmos dias da semana.**
- **Conversões recentes ainda podem subir** (a coluna aparece como "pendente").
- **Dados de leilão e impressões são estimativas.** Use para tendência.

---

## 11. Valores de referência (12–19/nov/2026)

| Item | Valor |
|---|---|
| Orçamento | R$ 30/dia |
| Estratégia | CPA desejado R$ 35 |
| Custo / Conversões | R$ 279,27 / 13 |
| CPA | R$ 21,48 |
| CPC médio | R$ 7,76 |
| Parcela de impressões | 22,57% |
| Perdida por classificação | 28,01% |
| Perdida por orçamento | 49,42% |
| Alarme | CPA > R$ 45 por 7 dias |
