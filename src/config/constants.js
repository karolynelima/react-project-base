export const CONFIG = {
  APP_TITLE: "Finanças Pro AI",
  GEMINI_MODEL: "gemini-2.5-flash-lite",
  CATEGORIES: ["Salário", "Freelance", "Investimentos", "Vendas", "Alimentação", "Lazer", "Transporte", "Saúde", "Habitação", "Subscrições", "Educação", "Outros"],
  CDI_ANUAL: 11.75, // Taxa de referência para projeções

  PROMPTS: {
    EXTRACT_PDF: (categories) => `Analise este documento financeiro. 
      Extraia TODOS os movimentos (ENTRADAS e SAÍDAS). 
      Responda APENAS com um array JSON no formato:
      [{"date": "YYYY-MM-DD", "description": "nome", "category": "escolha: ${categories.join(', ')}", "amount": 0.00, "type": "income" ou "expense", "isSubscription": true/false}]`,

    ANALYZE_PATTERNS: (transactions) => `Analise estes dados: ${JSON.stringify(transactions)}.
      Cria um relatório estruturado com resumo de fluxo, planos fixos e sugestões de poupança em PT-BR.`,

    GOAL_ADVICE: (goal, stats) => `
      És um Especialista em Investimentos. Analisa tecnicamente este objetivo:
      - Meta: ${goal.title} | Alvo: ${goal.target}R$ | Atual: ${goal.current}R$
      - Banco: ${goal.bank} | Produto: ${goal.investmentType} | Taxa: ${goal.cdbPercentage}% do CDI.
      - Prazo: ${goal.deadline || 'Não definido'}.
      
      Diz exatamente quanto ele deve investir hoje para acelerar e se a taxa de ${goal.cdbPercentage}% é competitiva (compara com 100% CDI). 
      Sê direto, técnico e usa Português de Portugal.`,

    ADVISOR_PROMPT: (contextData) => `
      É um Mentor Financeiro em PT-BR.
      CONTEXTO: Mês ${contextData.selectedMonth}, Saldo ${contextData.balance}R$, Fixos ${contextData.subscriptionTotal}R$.
      HISTÓRICO: ${JSON.stringify(contextData.recentTransactions)}
      PERGUNTA: "${contextData.userQuestion}"
      REGRA: Responder em no máximo 3 linhas. Ser direto ao ponto.`
  }
};
