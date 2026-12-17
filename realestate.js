// PL Real Estate = tudo que saiu para Real Estate (aba Saídas) + aportes diretos − resgates,
// acumulado até o mês pedido. É calculado na leitura: nada é gravado como saldo.
async function carregarRealEstate(db) {
  const [sai, aj] = await Promise.all([
    db.from('saidas_cliente').select('consultor_id,ano,mes,valor').eq('destino', 'RealEstate'),
    db.from('captacao_mensal').select('consultor_id,ano,mes,re_aporte,re_resgate').or('re_aporte.gt.0,re_resgate.gt.0'),
  ]);
  const num = v => parseFloat(v) || 0;
  return [
    ...(sai.data || []).map(r => ({ consultor_id: r.consultor_id, ano: r.ano, mes: r.mes, investido: num(r.valor), ajuste: 0 })),
    ...(aj.data || []).map(r => ({ consultor_id: r.consultor_id, ano: r.ano, mes: r.mes, investido: 0, ajuste: num(r.re_aporte) - num(r.re_resgate) })),
  ];
}
// ids: Set de consultores; período = meIni..meFim do ano
function resumoRealEstate(linhas, ids, ano, meIni, meFim) {
  let saldo = 0, investido = 0;
  linhas.forEach(r => {
    if (!ids.has(r.consultor_id) || r.ano > ano || (r.ano === ano && r.mes > meFim)) return;
    saldo += r.investido + r.ajuste;
    if (r.ano === ano && r.mes >= meIni) investido += r.investido;
  });
  return { saldo, investido };
}
