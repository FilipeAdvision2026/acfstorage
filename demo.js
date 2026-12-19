/* ACF Storage+ · Modo de demonstração da Área de cliente.
   Só é usado fora do site alojado (ex.: pré-visualização no Claude).
   Dados fictícios guardados apenas nesta janela do navegador. */
window.ACF_DEMO = !/github\.io$|acfstorage\.|acfadvision\./i.test(location.hostname);
window.mockSB = function () {
  const K = "acf_demo_db_v3", KS = "acf_demo_ses_v2";
  const ss = { get(k) { try { return JSON.parse(sessionStorage.getItem(k) || "null") } catch { return null } }, set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)) } catch { } } };
  const uid = () => ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c => (c ^ Math.random() * 16 >> 4).toString(16));
  function seed() {
    const c1 = "demo-c1", c2 = "demo-c2", hoje = new Date().toISOString().slice(0, 10);
    const inv = [];
    [["VS-0451", "M", "0451", [["Bicicleta de criança", "Desmontada, rodas à parte"], ["Caixas de livros (3)", "Romances e escolares"], ["Cadeira de escritório", ""]]],
     ["VS-0452", "M", "0452", [["Roupa de inverno", "2 sacos de vácuo"], ["Decorações de Natal", "Caixa vermelha"], ["Mala de viagem grande", ""]]],
     ["VS-0453", "M", "0453", [["Loiça", "Embalada em papel"], ["Candeeiro de pé", "Base desmontada"], ["Arquivo pessoal", "2 caixas de cartão"]]]]
      .forEach(([u, t, s, its]) => its.forEach(([i, d], n) => inv.push({ id: uid(), cliente_id: c1, origem: "acf", unidade: u, tamanho: t, selo: s, recolha: "2027-01-05", item: i, descricao: d, qtd: 1, ordem: n })));
    [["0001", "Frigorífico", 1, "Fundo esquerdo", 350], ["0002", "Caixas de mudança", 12, "Empilhadas à direita", null], ["0003", "Bicicleta de estrada", 1, "Junto à porta", 900]]
      .forEach(([e, i, q, d, v], n) => inv.push({ id: uid(), cliente_id: c1, origem: "cliente", por: n === 0 ? "acf" : null, unidade: "B012", etiqueta: e, item: i, qtd: q, descricao: d, valor: v, ordem: n }));
    return {
      clientes: [
        { id: c1, codigo: "D01", nome: "Cliente Exemplo", email: "cliente@exemplo.pt", nif: "500000000", telefone: "910000000", user_id: "demo-u1", ativo: true, pin: "4821", horario: "6:00–00:00, todos os dias", pagamento: "Débito direto", criado: hoje },
        { id: c2, codigo: "D02", nome: "Maria Exemplo", email: "maria@exemplo.pt", nif: "200000000", telefone: "920000000", user_id: null, ativo: true, pin: null, horario: "6:00–00:00, todos os dias", pagamento: "Transferência bancária", criado: hoje }],
      unidades: [
        { id: uid(), cliente_id: c1, unidade: "B012", descricao: "Box self-storage · 15 m²", contrato: "CT900", inicio: "2027-01-01", fim: "2027-06-30", mensalidade: 250 },
        { id: uid(), cliente_id: c1, unidade: "VS-M", descricao: "Valet Storage · 3 boxes M", contrato: "CT900", inicio: "2027-01-01", fim: null, mensalidade: 48 },
        { id: uid(), cliente_id: c2, unidade: "B013", descricao: "Box self-storage · 15 m²", contrato: "CT901", inicio: "2027-02-01", fim: null, mensalidade: 250 }],
      documentos: [
        { id: uid(), cliente_id: c1, tipo: "Contrato", titulo: "Contrato de prestação de serviços", data: "2027-01-01", ficheiro: c1 + "/d1.pdf", tamanho: 182000, estado: "Assinado" },
        { id: uid(), cliente_id: c1, tipo: "Fatura", titulo: "Fatura FT 2027/1", data: "2027-01-01", ficheiro: c1 + "/d2.pdf", tamanho: 96000, estado: "Paga", valor: 366.54 },
        { id: uid(), cliente_id: c1, tipo: "Fatura", titulo: "Fatura FT 2027/18", data: "2027-02-01", ficheiro: c1 + "/d3.pdf", tamanho: 96000, estado: "Por pagar", valor: 366.54 },
        { id: uid(), cliente_id: c1, tipo: "Recibo", titulo: "Recibo RC 2027/1", data: "2027-01-08", ficheiro: c1 + "/d4.pdf", tamanho: 52000 },
        { id: uid(), cliente_id: c1, tipo: "Mapa de consumos", titulo: "Consumos de eletricidade · janeiro", data: "2027-02-01", ficheiro: c1 + "/d5.pdf", tamanho: 64000 }],
      pedidos: [
        { id: uid(), cliente_id: c1, tipo: "Entrega de 3 boxes M", detalhes: {}, estado: "Concluído", criado: "2027-01-03T10:00:00Z" },
        { id: uid(), cliente_id: c1, tipo: "Recolha das boxes VS-0451 a 0453", detalhes: {}, estado: "Concluído", criado: "2027-01-05T10:00:00Z" }],
      inventario: inv
    };
  }
  let T = ss.get(K) || seed(); const save = () => ss.set(K, T);
  let SES = ss.get(KS);
  const FILES = {};
  const meuId = () => { const c = SES && !SES.eq && T.clientes.find(c => c.user_id === SES.user.id); return c ? c.id : null };
  function q(tab) {
    let op = "select", payload = null, filt = [], ord = [], lim = null, one = 0, join = false;
    const b = {
      select(s) { if (s && s.includes("clientes(")) join = true; return b },
      insert(d) { op = "insert"; payload = d; return b }, update(d) { op = "update"; payload = d; return b }, delete() { op = "delete"; return b },
      eq(k, v) { filt.push(r => r[k] === v); return b }, in(k, v) { filt.push(r => v.includes(r[k])); return b },
      order(k, o) { ord.push([k, o && o.ascending === false]); return b }, limit(n) { lim = n; return b },
      maybeSingle() { one = 1; return b }, single() { one = 2; return b },
      then(res, rej) { try { res(run()) } catch (e) { rej(e) } }
    };
    function run() {
      const t = T[tab] || (T[tab] = []); const m = r => filt.every(f => f(r)); let rows;
      if (op === "insert") { rows = (Array.isArray(payload) ? payload : [payload]).map(r => ({ id: uid(), criado: new Date().toISOString(), ...(tab === "pedidos" ? { estado: "Novo" } : {}), ...r })); t.push(...rows) }
      else if (op === "update") { rows = t.filter(m); rows.forEach(r => Object.assign(r, payload)) }
      else if (op === "delete") { rows = t.filter(m); T[tab] = t.filter(r => !m(r)) }
      else {
        rows = t.filter(m);
        if (SES && !SES.eq) { const me = meuId(); rows = rows.filter(r => tab === "clientes" ? r.id === me : r.cliente_id === me) }
        ord.slice().reverse().forEach(([k, d]) => rows = [...rows].sort((a, b) => ((a[k] ?? "") > (b[k] ?? "") ? 1 : (a[k] ?? "") < (b[k] ?? "") ? -1 : 0) * (d ? -1 : 1)));
        if (lim) rows = rows.slice(0, lim);
        if (join) rows = rows.map(r => ({ ...r, clientes: T.clientes.find(c => c.id === r.cliente_id) || null }))
      }
      if (op !== "select") save();
      rows = JSON.parse(JSON.stringify(rows)); return { data: one ? (rows[0] || null) : rows, error: null }
    }
    return b
  }
  return {
    demo: true,
    from: q,
    rpc: async (n, a) => {
      if (n === "email_autorizado") return { data: /@/.test(a.p_email), error: null };
      if (n === "e_equipa") return { data: !!(SES && SES.eq), error: null };
      if (n === "ligar_conta") { const c = T.clientes.find(c => c.email === SES.user.email) || T.clientes[0]; c.user_id = SES.user.id; save(); return { data: c.id, error: null } }
      return { data: null, error: null }
    },
    auth: {
      getSession: async () => ({ data: { session: SES } }),
      signInWithOtp: async () => ({ error: null }),
      verifyOtp: async ({ email }) => {
        const eq = /^geral@acfadvision\.com$/i.test(email), c = T.clientes.find(c => c.email.toLowerCase() === email.toLowerCase()) || T.clientes[0];
        SES = { eq, user: { id: eq ? "demo-eq" : (c.user_id || "demo-u-" + c.id), email: eq ? email : c.email } }; ss.set(KS, SES);
        return { data: { session: SES }, error: null }
      },
      signOut: async () => { SES = null; ss.set(KS, null); return { error: null } }
    },
    storage: {
      from: () => ({
        upload: async (p, f) => { FILES[p] = f; return { data: { path: p }, error: null } },
        remove: async ps => { ps.forEach(p => delete FILES[p]); return { error: null } },
        createSignedUrl: async p => { const f = FILES[p] || new Blob(["%PDF-1.4\n% Documento de demonstração ACF Storage+\n"], { type: "application/pdf" }); return { data: { signedUrl: URL.createObjectURL(f) }, error: null } }
      })
    }
  };
};
window.demoBanner = function (txt) {
  document.body.insertAdjacentHTML("afterbegin", '<div style="background:#fff4d6;color:#6b4e00;border-bottom:1px solid #f0d58a;padding:8px 16px;font-size:13px;text-align:center;line-height:1.4">' + txt + '</div>');
};
