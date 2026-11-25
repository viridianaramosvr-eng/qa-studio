// MODO DEMO (GitHub Pages / navegador sin Claude)
// La app real pide a Claude que califique. Fuera de Claude no hay IA, así que este archivo
// simula la respuesta SOLO para los casos ficticios incluidos (casos de ejemplo y banco de pruebas):
// devuelve los niveles de la clave del supervisor. Así se puede recorrer el flujo completo.
(function(){
  if (window.claude) return; // dentro de Claude se usa la IA real
  window.MODO_DEMO = true;
  const palabras = t => new Set(((t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").match(/[a-zñ]{4,}/g))||[]);
  const parecido = (a,b) => { let n=0; a.forEach(w=>{ if(b.has(w)) n++ }); return n/Math.max(1,Math.min(a.size,b.size)); };
  function casos(){
    const c = (typeof CASOS!=="undefined") ? CASOS : [];
    return [...c, ...(window.BANCO||[])];
  }
  function buscar(prompt){
    const m = prompt.match(/CONVERSACIÓN\n"""\n([\s\S]*?)\n"""/);
    if (!m) return null;
    const p = palabras(m[1]); let mejor=null, top=0;
    casos().forEach(c => { const s = parecido(p, palabras(c.trans)); if (s>top){ top=s; mejor=c; } });
    return top >= 0.6 ? mejor : null;
  }
  function respuesta(prompt){
    const c = buscar(prompt);
    if (!c || !c.oro) throw { code:"demo", message:"Modo demo: sin Claude solo se califican los casos ficticios incluidos (Ejemplos y Banco de pruebas). Para calificar conversaciones propias, abre la app dentro de Claude." };
    const ids = Object.keys(c.oro);
    const foco = ids.find(i => c.oro[i] !== "cumple") || ids[0];
    return {
      criterios: ids.map(id => ({ id, nivel:c.oro[id], evidencia:"(modo demo)", razon:"Nivel tomado de la clave del supervisor; en la app real lo justifica la IA con una cita." })),
      errores_criticos: (c.criticos||[]).map(id => ({ id, evidencia:"(modo demo)" })),
      datos: { motivo:"(modo demo)", puede_operar:"no_se_pregunto", promesa:{ existe:false, monto:null, fecha:null, regla:"ninguna" }, producto_candidato:"ninguno", driver_molesto:false },
      coaching: { fortaleza:"(modo demo) En la app real, la IA redacta la fortaleza observada.", criterio_a_trabajar:foco, retro:"(modo demo) En la app real, la IA escribe 2–3 frases de retroalimentación dirigidas al asesor.", compromiso:"(modo demo) Acción concreta para la siguiente interacción." },
      resumen: "Calificación simulada (modo demo) con la clave del supervisor.",
      scorecard_sugerido: c.tipo
    };
  }
  async function sample(prompt){
    try { return { text: JSON.stringify(respuesta(prompt)) }; }
    catch(e){ if (/LOTE \(JSON\)/.test(prompt)) return { text:"(Modo demo) En la app real, la IA resume aquí los patrones del lote, los criterios que más se repiten y una acción para la semana." }; throw e; }
  }
  sample.json = async prompt => respuesta(prompt);
  window.claude = { use: async cap => { if (cap==="sample") return sample; throw new Error("No disponible en modo demo"); } };
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("div");
    b.style.cssText = "background:#FFF4DE;color:#5C3A00;border-bottom:1px solid #FFE2B8;padding:8px 28px;font:13.5px Inter,system-ui,sans-serif";
    b.innerHTML = "<b>Modo demo.</b> Todos los datos son ficticios. Sin Claude, la calificación se simula con la clave del supervisor de los casos incluidos y nada se guarda al cerrar la página.";
    document.body.prepend(b);
  });
})();
