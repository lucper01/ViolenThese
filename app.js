const levels = [
 {id:1,title:"Cadre respectueux",color:"var(--green)",advice:"Des relations de travail compatibles avec le développement de l’autonomie.",items:[
 ["Encadrement","Les attentes, les objectifs et les modalités de suivi sont explicités et discutés."],
 ["Communication","Les critiques portent sur le travail scientifique, sans dévalorisation de la personne."],
 ["Temps de travail","Les temps de repos et les absences sont respectés."],
 ["Reconnaissance","Les contributions scientifiques sont reconnues et les désaccords peuvent être discutés."],
 ["Autonomie","Tu peux poser des questions et solliciter un avis extérieur sans crainte de représailles."]]},
 {id:2,title:"Vigilance",color:"var(--yellow)",advice:"Des dysfonctionnements à identifier et à discuter, selon le contexte et leur répétition.",items:[
 ["Encadrement","Les objectifs changent fréquemment sans explication ni réévaluation de la charge."],
 ["Communication","Les demandes restent régulièrement sans réponse et le suivi est imprévisible."],
 ["Temps de travail","Des sollicitations hors horaires deviennent habituelles, sans urgence identifiée."],
 ["Reconnaissance","Les règles relatives aux signatures de publications restent floues."],
 ["Autonomie","Il devient difficile d’exprimer un désaccord ou de fixer une limite."]]},
 {id:3,title:"Alerte",color:"var(--orange)",advice:"Des comportements préoccupants. Il peut être utile de solliciter un appui indépendant.",items:[
 ["Encadrement","Le renouvellement du financement ou l’avenir de la thèse est utilisé comme moyen de pression."],
 ["Communication","Tu subis des humiliations, des cris ou des remarques dénigrantes."],
 ["Temps de travail","On exige une disponibilité permanente ou on te culpabilise lorsque tu prends du repos."],
 ["Reconnaissance","Tes contributions sont écartées ou appropriées sans discussion."],
 ["Autonomie","On cherche à t’isoler de tes collègues ou à t’empêcher de solliciter un avis extérieur."]]},
 {id:4,title:"Violences et danger",color:"var(--red)",advice:"Des situations graves qui justifient un soutien et, si nécessaire, une mise en sécurité.",items:[
 ["Communication","Tu subis des menaces, insultes discriminatoires ou intimidations."],
 ["Intégrité","Tu subis des gestes sexuels non consentis, du chantage sexuel ou des agressions physiques."],
 ["Intégrité","On te contraint à falsifier, dissimuler ou fabriquer des données scientifiques."],
 ["Autonomie","Des représailles sont exercées après un refus, un signalement ou une demande d’aide."],
 ["Temps de travail","Des contraintes sont imposées malgré un danger manifeste pour ta santé ou ta sécurité."]]}
];
const themes = [...new Set(levels.flatMap(l=>l.items.map(i=>i[0])))].sort();
const select = document.querySelector("#theme");
for(const theme of themes){const option=document.createElement("option");option.value=theme;option.textContent=theme;select.append(option);}
function render(){
 const container=document.querySelector("#levels");container.replaceChildren();
 for(const level of levels){
   const items=level.items.filter(i=>!select.value||i[0]===select.value);
   if(!items.length)continue;
   const box=document.createElement("article");box.className="level";box.style.setProperty("--shade",level.color);
   const aside=document.createElement("aside");const num=document.createElement("div");num.className="num";num.textContent=String(level.id).padStart(2,"0");
   const title=document.createElement("h3");title.textContent=level.title;const advice=document.createElement("div");advice.textContent=level.advice;aside.append(num,title,advice);
   const detail=document.createElement("div");detail.className="detail";
   for(const [theme,scenario] of items){const row=document.createElement("div");row.className="scenario";const tag=document.createElement("span");tag.className="tag";tag.textContent=theme;const desc=document.createElement("span");desc.textContent=scenario;row.append(tag,desc);detail.append(row);}
   box.append(aside,detail);container.append(box);
 }
}
select.addEventListener("change",render);document.querySelector("#print").addEventListener("click",()=>window.print());render();
