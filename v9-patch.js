'use strict';
(function(){
  const $=id=>document.getElementById(id);
  const byText=(sel,txt)=>Array.from(document.querySelectorAll(sel)).find(e=>e.textContent.trim().startsWith(txt));
  const targets=[
    ['Flexões','54 (03/12)','42','56','+14 sobre o corte','60'],
    ['Abdominais ACADEPOL','44 (03/12)','40','50','+10 sobre o corte','54'],
    ['Agachamentos','55 (03/12)','42','56','+14 sobre o corte','60'],
    ['Cooper 12 min','2.350 m (26/11, com mal-estar)','2.200 m','2.500 m','+300 m sobre o corte','2.600 m']
  ];
  // colunas: semana, período, fase, corridas fáceis, flexões, abdominais, agachamentos, corrida de qualidade própria, força e testes
  // Máximo de 3 corridas por semana: qualidade própria (segunda) + aula (quinta) + fácil (sábado).
  // Prova prevista: Cooper quinta 14/01/2027; abdominal, flexão e agachamento quinta 21/01/2027.
  const weeks=[
    ['1','07–13/12','Retomada e base','Qui aula (como de costume) · Sáb fácil 25 min, opcional','Ter 4×30 · Sex EMOM 10 min × 14','Ter EMOM 10 min × 12 · Sex 5×20','Ter goblet 3×10 + corporal 3×30','Seg 07/12: 4×3 min RPE 8 (pausa 2 min)','Sem testes máximos; fixar técnica e cadência'],
    ['2','14–20/12','Construção','Qui aula · Sáb 19/12: Cooper de calibração','Ter 4×32 · Sex EMOM 10 × 15','Ter EMOM 10 × 13 · Sex 5×22','Ter goblet 3×12 + corporal 3×35','Seg 14/12: 4×4 min RPE 8–9 (pausa 3 min)','Sáb 19/12: Cooper só se saudável; reajustar ritmos'],
    ['3','21–27/12','Específico (Natal)','Qui aula (se houver) · Sáb fácil 30 min','Ter 4×34 · Sex EMOM 10 × 16','Ter EMOM 10 × 14 · Sex 5×24','Ter goblet 3×12 (+carga) + corporal 3×38','Seg 21/12: 4×4 min nos ritmos novos','Se a aula não ocorrer, faça uma corrida moderada de 30 min na quinta'],
    ['4','28/12–03/01','Pico','Qui 31/12: aula leve (sem máximo) · Sáb 02/01: ENSAIO do Cooper','Ter 4×35 · Sex 3×25 leve','Ter EMOM 10 × 15 · Sex 4×25','Ter goblet 3×10 + corporal 3×40','Seg 28/12: 3×600 m ritmo meta (pausa 2 min)','Sáb 02/01: ensaio do Cooper (cafeína, café da manhã e horário da prova) · Dom 03/01 descanso'],
    ['5','04–10/01','Taper de corrida (−40%)','Qui 07/01: aula em ritmo moderado, sem máximo · Sáb 09/01: fácil 20 min + 4 acelerações','Ter 3×30 · Sex: ensaio (1 série máxima)','Ter EMOM 8 × 12 · Sex: ensaio (1 série máxima)','Ter goblet 2×10 + corporal 2×30 (último com carga) · Sex: ensaio (1 máxima)','Seg 04/01: 4×400 m ritmo meta (pausa 90 s)','Sex 08/01: ensaio de força na ordem oficial (abd, flexão, agachamento)'],
    ['6','11–14/01','Taper II e Cooper','Seg 11/01: 15 min fácil + 4 acelerações de 100 m','Ter 12/01: 2×15 leve','Ter 12/01: 2×12 leve','Sem pernas até o Cooper','—','Qua 13/01 descanso, carboidrato, sono · Qui 14/01: COOPER (prova prevista)'],
    ['7','15–21/01','Taper de força e prova','Sáb 16/01: fácil 15–20 min, opcional','Seg 18/01: 3×25 (último volume) · Ter 19/01: 1×10','Seg 18/01: 3×12 · Ter 19/01: 1×10','Seg 18/01: 3×30 corporal · Ter 19/01: 1×10','—','Sex 15/01 descanso (pós-Cooper) · Qua 20/01 descanso e sono · Qui 21/01: abdominal, flexão e agachamento (prova prevista)']
  ];
  const row=c=>'<tr>'+c.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
  function apply(){
    try{
      const tr=$('targetRows');if(tr)tr.innerHTML=targets.map(row).join('');
      const tw=$('tableWeeks');if(tw)tw.innerHTML=weeks.map(row).join('');
      const m=byText('tbody td','Novembro');
      if(m){m.closest('tbody').innerHTML=[
        ['07–20/12 · base e construção (calibração 19/12)','54–56','44–46','55–58','2.350–2.450 m'],
        ['21/12–03/01 · específico e ensaio do Cooper (02/01)','56–58','47–50','56–60','2.450–2.550 m'],
        ['04–21/01 · taper e provas (Cooper 14/01; força 21/01)','56 (avançada 60)','50 (avançada 54)','56 (avançada 60)','2.500 m (avançada 2.600)']].map(row).join('');}
      const cal=byText('.workout h4','26/out');
      if(cal){cal.parentElement.parentElement.innerHTML=
        '<div class="workout"><h4>07/12 – 20/12</h4><p>Retomada, base aeróbica e abdominal. Calibração do Cooper em 19/12.</p></div>'+
        '<div class="workout"><h4>21/12 – 03/01</h4><p>Especificidade e ensaio do Cooper em 02/01.</p></div>'+
        '<div class="workout"><h4>04/01 – 21/01</h4><p>Taper. Cooper previsto em quinta 14/01 e abdominal, flexão e agachamento em quinta 21/01.</p></div>';}
      const h2s=Array.from(document.querySelectorAll('h2'));
      const pr=h2s.find(e=>e.textContent.trim()==='Prioridades reais');
      if(pr)pr.parentElement.innerHTML='<h2>Prioridades reais</h2>'+
        '<p><strong>1 · Cooper com margem, sem estourar a carga.</strong> Você corre 1–2×/semana e a aula é na quinta, então o teto são 3 corridas: qualidade própria na segunda, aula na quinta e fácil no sábado. Meta 2.500 m, avançada 2.600 m (prova prevista 14/01).</p>'+
        '<p><strong>2 · Abdominal na regra oficial.</strong> Supra com mãos na nuca/orelha, subindo até tocar a perna. Menor folga sobre o corte (44 contra 40). Meta 50, avançada 54. Treine sempre nessa amplitude; se a repetição não toca, não conta.</p>'+
        '<p><strong>3 · Flexão e agachamento.</strong> Flexão aberta ou fechada, contada na descida; agachamento descendo com as mãos à frente. Meta 56 e avançada 60 (prova prevista 21/01).</p>'+
        '<p><strong>4 · Ensaios.</strong> 19/12 calibração do Cooper; 02/01 ensaio do Cooper; 08/01 ensaio de força na ordem oficial. Teste cafeína, café da manhã e horário antes.</p>'+
        '<p><strong>5 · Segurança.</strong> Dor 0–2 segue; dor 3 reduz e observa 24 h; dor ≥4 ou doença suspende. As datas de 14/01 e 21/01 ainda são previsão: confirme com a ACADEPOL.</p>';
      const pe=h2s.find(e=>e.textContent.trim()==='Progressão específica');
      if(pe)pe.parentElement.innerHTML='<h2>Progressão específica</h2>'+
        '<p><strong>Cooper:</strong> qualidade própria na segunda (4×3 → 4×4 → 4×4 nos ritmos novos → 3×600 m → 4×400 m em ritmo de meta). A aula de quinta vale como segundo estímulo; nas semanas 4 e 5 segure o ritmo nela. 2.500 m ≈ 4:48/km (400 m em 1:55); 2.600 m ≈ 4:37/km (400 m em 1:51).</p>'+
        '<p><strong>Abdominal:</strong> EMOM de 10 min com 12 → 15 repetições por minuto (terça) e 5×20–25 (sexta), todas na amplitude oficial. Sempre RIR ≥2.</p>'+
        '<p><strong>Flexão e agachamento:</strong> 4×30–35 (terça) e EMOM leve (sexta); goblet 3×10–12 com carga moderada; agachamento corporal com mãos à frente e descida controlada. Sem falha muscular.</p>'+
        '<p><strong>Taper:</strong> corrida −40% na semana 5 e −60% na semana 6 (Bosquet et al., 2007). A força segue até 18/01 e só então cai para ativação, porque a prova de força é uma semana depois.</p>';
      const per=h2s.find(e=>e.textContent.trim().startsWith('Blocos e progressão'));
      if(per)per.textContent='Blocos e progressão de 7 semanas · 07/12/2026 a 21/01/2027';
      const ci=$('cooperInput');if(ci&&(ci.value==='2400'||ci.value==='2450')){ci.value='2500';ci.dispatchEvent(new Event('input',{bubbles:true}));}
    }catch(e){}
  }
  let busy=false;
  const run=()=>{if(busy)return;busy=true;apply();setTimeout(()=>{busy=false},50);};
  [300,900,2000].forEach(t=>setTimeout(run,t));
  document.addEventListener('click',()=>setTimeout(run,150));
  document.addEventListener('change',()=>setTimeout(run,150));
  run();
})();
