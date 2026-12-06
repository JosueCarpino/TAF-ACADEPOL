'use strict';
(function(){
  const $=id=>document.getElementById(id);
  const byText=(sel,txt)=>Array.from(document.querySelectorAll(sel)).find(e=>e.textContent.trim().startsWith(txt));
  const targets=[
    ['Flexões','54 (03/12)','42','52','+10 sobre o corte','56'],
    ['Abdominais ACADEPOL','44 (03/12)','40','48','+8 sobre o corte','52'],
    ['Agachamentos','55 (03/12)','42','52','+10 sobre o corte','56'],
    ['Cooper 12 min','2.350 m (26/11, com mal-estar)','2.200 m','2.450 m','+250 m sobre o corte','2.550 m']
  ];
  const weeks=[
    ['1','07–13/12','Retomada e base','2 fáceis de 30–40 min + 1 qualidade','Leve, 1×','Abdominal 3×10–15, 2×','Leve, 1×','5 × 3 min RPE 7–8, pausa 2 min','Abdominal e técnica; sem testes'],
    ['2','14–20/12','Construção','2 fáceis + longa fácil','50–60% do máximo, 2×','Abdominal 3×, 3 séries','50–60% do máximo, 2×','6 × 3 min ou 4 × 5 min','Manutenção de flexão e agachamento'],
    ['3','21–27/12','Especificidade e simulado','1 Cooper completo (se recuperado) + ritmo-alvo curto','Simulado','Simulado','Simulado','Ritmo de prova em trechos curtos','Simulado das 3 provas em dias separados'],
    ['4','28/12–03/01','Consolidação','Volume da semana 2','Manutenção','Abdominal 2–3×','Manutenção','Qualidade mantida','Sem testes máximos'],
    ['5','04–10/01','Início do taper','Volume −30% + 2 acelerações','Volume −30%','Volume −30%','Volume −30%','Acelerações curtas','Sem falha muscular'],
    ['6','11–14/01','Taper final e prova','1 trote leve + 3 acelerações (seg/ter)','Ativação curta','Ativação curta','Ativação curta','Quarta-feira descanso','Prova na quinta, 14/01 (confirmar)']
  ];
  const row=c=>'<tr>'+c.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
  function apply(){
    try{
      const tr=$('targetRows');if(tr)tr.innerHTML=targets.map(row).join('');
      const tw=$('tableWeeks');if(tw)tw.innerHTML=weeks.map(row).join('');
      const m=byText('tbody td','Novembro');
      if(m){m.closest('tbody').innerHTML=[
        ['Dezembro · retomada e construção','52–54','44–46','52–54','2.350–2.450 m'],
        ['21/12–03/01 · simulado e consolidação','54–56','46–48','52–55','2.400–2.500 m'],
        ['04–14/01 · taper e prova','52 (avançada 56)','48 (avançada 52)','52 (avançada 56)','2.450 m (avançada 2.550)']].map(row).join('');}
      const cal=byText('.workout h4','26/out');
      if(cal){cal.parentElement.parentElement.innerHTML=
        '<div class="workout"><h4>07/12 – 20/12</h4><p>Retomada, base aérobica e abdominal. Sem testes máximos.</p></div>'+
        '<div class="workout"><h4>21/12 – 03/01</h4><p>Especificidade, simulado na semana 3 e consolidação.</p></div>'+
        '<div class="workout"><h4>04/01 – 14/01</h4><p>Taper nas semanas 5 e 6; prova prevista na quinta, 14/01/2027.</p></div>';}
      const h2s=Array.from(document.querySelectorAll('h2'));
      const pr=h2s.find(e=>e.textContent.trim()==='Prioridades reais');
      if(pr)pr.parentElement.innerHTML='<h2>Prioridades reais</h2>'+
        '<p><strong>1 · Abdominal.</strong> Menor folga sobre o corte da nota 100 (44 contra 40). Meta de margem 48, avançada 52, no protocolo oficial da ACADEPOL, 2 a 3 sessões submaxímas por semana.</p>'+
        '<p><strong>2 · Cooper com margem.</strong> O último teste (2.350 m) foi feito com mal-estar. Meta 2.450 m, avançada 2.550 m, com 1 sessão de qualidade, 1 longa fácil e 1 fácil por semana. Corrida forte da ACADEPOL substitui a qualidade.</p>'+
        '<p><strong>3 · Flexão e agachamento em manutenção.</strong> Já estão acima do corte (54 e 55 contra 42). Mantenha 1 a 2 sessões leves por semana.</p>'+
        '<p><strong>4 · Segurança.</strong> Dor 0–2 segue; dor 3 reduz e observa 24 h; dor ≥4 ou doença suspende. Taper só com data confirmada.</p>'+
        '<p><strong>5 · Protocolo.</strong> Confirme com a ACADEPOL o padrão de execução do abdominal antes da prova.</p>';
      const pe=h2s.find(e=>e.textContent.trim()==='Progressão específica');
      if(pe)pe.parentElement.innerHTML='<h2>Progressão específica</h2>'+
        '<p><strong>Abdominal:</strong> 3 × 10–15 nas semanas 1–2, depois 2–3 sessões por semana até a semana 4, sempre com RIR ≥2.</p>'+
        '<p><strong>Flexão e agachamento:</strong> manutenção a 50–60% do máximo, sem acumular com circuitos intensos da ACADEPOL.</p>'+
        '<p><strong>Cooper:</strong> qualidade controlada em RPE 7–8, 1 simulado completo na semana 3 se estiver recuperado e sem sintomas.</p>'+
        '<p><strong>Taper:</strong> volume −30% na semana 5 e ativação curta na semana 6; só com a data confirmada.</p>';
      const per=h2s.find(e=>e.textContent.trim().startsWith('Blocos e progressão'));
      if(per)per.textContent='Blocos e progressão de 6 semanas · 07/12/2026 a 14/01/2027';
      const ci=$('cooperInput');if(ci&&ci.value==='2400'){ci.value='2450';ci.dispatchEvent(new Event('input',{bubbles:true}));}
    }catch(e){}
  }
  let busy=false;
  const run=()=>{if(busy)return;busy=true;apply();setTimeout(()=>{busy=false},50);};
  [300,900,2000].forEach(t=>setTimeout(run,t));
  document.addEventListener('click',()=>setTimeout(run,150));
  document.addEventListener('change',()=>setTimeout(run,150));
  run();
})();
