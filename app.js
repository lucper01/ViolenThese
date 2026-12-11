"use strict";
const en = {
 skip:"Skip to content",brandSubtitle:"The doctoral violence awareness scale",navLabel:"Main navigation",navScale:"Awareness scale",navHelp:"Resources",customize:"Personalization",close:"Close personalization",language:"Language",appearance:"Appearance",light:"Light",dark:"Dark",system:"System",accessibility:"Accessibility",
 largeText:"Larger text",largeTextHelp:"Increase the text size.",highContrast:"High contrast",highContrastHelp:"Strengthen the contrast between text and backgrounds.",dyslexia:"Dyslexia-friendly reading",dyslexiaHelp:"Simpler typeface, increased line and word spacing.",reduceMotion:"Reduce motion",reduceMotionHelp:"Disable transitions and animated scrolling.",enableAll:"Select all",resetAll:"Clear all",saved:"Your preferences are stored only on this device.",
 eyebrow:"DOCTORAL STUDIES · WORKING CONDITIONS",title:"The PhD violence awareness scale.",lead:"Identify behaviours, recognize boundaries and find support.",explore:"Explore the situations",help:"Find support",visualTitle:"THE LEVELS",level1:"Respectful environment",level2:"Be alert",level3:"Warning signs",level4:"Violence and danger",visualFoot:"A qualitative guide, not a score.",context:"UNDERSTAND",introTitle:"A PhD in a respectful environment",introText:"The supervisory relationship involves an institutional power imbalance. Scientific rigour does not require humiliation, coercion or violations of integrity. This awareness tool helps put words to situations you have experienced or witnessed.",note:"Awareness prototype, not psychometrically validated. The levels are indicative guidelines, not a diagnosis or a legal classification.",step1:"01 / IDENTIFY",scaleTitle:"The situations",print:"Print / PDF",filter:"Topic",allThemes:"All topics",step2:"02 / FIND SUPPORT",helpTitle:"Who can you turn to?",resource1Title:"Doctoral school",resource1:"Individual monitoring committee, doctoral school management or a contact person independent of your supervisors.",resource2Title:"Institution and employer",resource2:"Reporting service, occupational health service, preventive medicine service, staff representatives or trade union.",resource3Title:"External support",resource3:"Specialist organizations, healthcare professionals or victim support services. If there is immediate danger, prioritize getting to safety and contacting emergency services.",supportNote:"You do not need to wait for a situation to get worse before talking about it. Choose someone you trust and find out how confidentiality is handled.",footer:"Working version 0.2 · No personal data collected.",backTop:"Back to top ↑"
};
const fr = {};
document.querySelectorAll("[data-i18n]").forEach(el => {fr[el.dataset.i18n] = el.textContent;});
document.querySelectorAll("[data-i18n-aria]").forEach(el => {if(!fr[el.dataset.i18nAria])fr[el.dataset.i18nAria]=el.getAttribute("aria-label");});
const topics = {
 supervision:["Encadrement","Supervision"], communication:["Communication","Communication"], time:["Temps de travail","Working hours"], recognition:["Reconnaissance","Recognition"], autonomy:["Autonomie","Autonomy"], integrity:["Intégrité","Integrity"]
};
const levels = [
 {id:1,advice:["Des relations de travail compatibles avec le développement de l’autonomie.","Working relationships that support the development of autonomy."],items:[
 ["supervision","Les attentes, les objectifs et les modalités de suivi sont explicités et discutés.","Expectations, objectives and supervision arrangements are clarified and discussed."],
 ["communication","Les critiques portent sur le travail scientifique, sans dévalorisation de la personne.","Criticism focuses on scientific work without belittling the person."],
 ["time","Les temps de repos et les absences sont respectés.","Rest periods and absences are respected."],
 ["recognition","Les contributions scientifiques sont reconnues et les désaccords peuvent être discutés.","Scientific contributions are acknowledged and disagreements can be discussed."],
 ["autonomy","Tu peux poser des questions et solliciter un avis extérieur sans crainte de représailles.","You can ask questions and seek outside advice without fear of retaliation."]]},
 {id:2,advice:["Des dysfonctionnements à identifier et à discuter, selon le contexte et leur répétition.","Problems to identify and discuss, taking their context and recurrence into account."],items:[
 ["supervision","Les objectifs changent fréquemment sans explication ni réévaluation de la charge.","Objectives frequently change without explanation or reassessment of the workload."],
 ["communication","Les demandes restent régulièrement sans réponse et le suivi est imprévisible.","Requests regularly go unanswered and supervision is unpredictable."],
 ["time","Des sollicitations hors horaires deviennent habituelles, sans urgence identifiée.","Out-of-hours requests become routine without any identified urgency."],
 ["recognition","Les règles relatives aux signatures de publications restent floues.","Rules regarding publication authorship remain unclear."],
 ["autonomy","Il devient difficile d’exprimer un désaccord ou de fixer une limite.","It becomes difficult to express disagreement or set boundaries."]]},
 {id:3,advice:["Des comportements préoccupants. Il peut être utile de solliciter un appui indépendant.","Concerning behaviours. Seeking independent support may be helpful."],items:[
 ["supervision","Le renouvellement du financement ou l’avenir de la thèse est utilisé comme moyen de pression.","Funding renewal or the future of your PhD is used as leverage."],
 ["communication","Tu subis des humiliations, des cris ou des remarques dénigrantes.","You are subjected to humiliation, shouting or disparaging remarks."],
 ["time","On exige une disponibilité permanente ou on te culpabilise lorsque tu prends du repos.","You are expected to be constantly available or made to feel guilty for taking time off."],
 ["recognition","Tes contributions sont écartées ou appropriées sans discussion.","Your contributions are dismissed or appropriated without discussion."],
 ["autonomy","On cherche à t’isoler de tes collègues ou à t’empêcher de solliciter un avis extérieur.","Someone tries to isolate you from colleagues or prevent you from seeking outside advice."]]},
 {id:4,advice:["Des situations graves qui justifient un soutien et, si nécessaire, une mise en sécurité.","Serious situations that warrant support and, where necessary, getting to safety."],items:[
 ["communication","Tu subis des menaces, insultes discriminatoires ou intimidations.","You are subjected to threats, discriminatory insults or intimidation."],
 ["integrity","Tu subis des gestes sexuels non consentis, du chantage sexuel ou des agressions physiques.","You experience non-consensual sexual contact, sexual coercion or physical assault."],
 ["integrity","On te contraint à falsifier, dissimuler ou fabriquer des données scientifiques.","You are coerced into falsifying, concealing or fabricating scientific data."],
 ["autonomy","Des représailles sont exercées après un refus, un signalement ou une demande d’aide.","Retaliation occurs after a refusal, a report or a request for help."],
 ["time","Des contraintes sont imposées malgré un danger manifeste pour ta santé ou ta sécurité.","Demands are imposed despite an obvious risk to your health or safety."]]}
];
const key="violenthese-preferences-v1";
const defaults={lang:"fr",theme:"light",largeText:false,highContrast:false,dyslexia:false,reduceMotion:false};
const optionKeys=["largeText","highContrast","dyslexia","reduceMotion"];
function load(){
 try{
  const saved=JSON.parse(localStorage.getItem(key))||{};
  return {lang:saved.lang==="en"?"en":"fr",theme:["light","dark","system"].includes(saved.theme)?saved.theme:"light",...Object.fromEntries(optionKeys.map(k=>[k,saved[k]===true]))};
 }catch{return {...defaults};}
}
const prefs=load();
const t=k=>(prefs.lang==="en"?en:fr)[k]||fr[k]||k;
const darkMedia=window.matchMedia("(prefers-color-scheme: dark)");
const root=document.documentElement;
const filter=document.querySelector("#theme");
const dialog=document.querySelector("#preferences");
const trigger=document.querySelector("#customize");
function save(){try{localStorage.setItem(key,JSON.stringify(prefs));}catch{/* The page remains usable if storage is unavailable. */}}
function appearance(){
 root.dataset.theme=prefs.theme==="system"?(darkMedia.matches?"dark":"light"):prefs.theme;
 root.dataset.largeText=String(prefs.largeText);root.dataset.contrast=String(prefs.highContrast);root.dataset.dyslexia=String(prefs.dyslexia);root.dataset.motion=String(prefs.reduceMotion);
 document.querySelectorAll("[data-theme]").forEach(el=>{if(el.tagName==="BUTTON")el.setAttribute("aria-pressed",String(el.dataset.theme===prefs.theme));});
 document.querySelectorAll("[data-option]").forEach(el=>{el.checked=prefs[el.dataset.option];});
 document.querySelector('meta[name="theme-color"]').content=root.dataset.theme==="dark"?"#07130f":"#0b2f23";
}
function node(tag,cls,content){const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el;}
function render(){
 const idx=prefs.lang==="en"?1:0;
 const host=document.querySelector("#levels");host.replaceChildren();
 let count=0;
 for(const level of levels){
  const items=level.items.filter(i=>!filter.value||i[0]===filter.value);
  if(!items.length)continue;
  count+=items.length;
  const article=node("article","level");article.dataset.level=String(level.id);
  const title=node("h3","",t("level"+level.id));title.id="level-title-"+level.id;article.setAttribute("aria-labelledby",title.id);
  const head=node("div","level-header");const numeral=node("span","level-num",String(level.id).padStart(2,"0"));numeral.setAttribute("aria-hidden","true");head.append(numeral,title,node("p","",level.advice[idx]));
  const list=node("ul","level-list");
  for(const item of items){const li=node("li","scenario"),marker=node("span","scenario-marker"),body=node("div");marker.setAttribute("aria-hidden","true");body.append(node("span","tag",topics[item[0]][idx]),node("div","scenario-text",item[idx+1]));li.append(marker,body);list.append(li);}
  article.append(head,list);host.append(article);
 }
 document.querySelector("#results").textContent=prefs.lang==="en"?count+" "+(count===1?"situation":"situations"):count+" "+(count===1?"situation":"situations");
}
function language(){
 root.lang=prefs.lang;
 document.title=prefs.lang==="en"?"ViolenThese | PhD violence awareness scale":"ViolenThese | Le violentomètre de la thèse";
 document.querySelector('meta[name="description"]').content=prefs.lang==="en"?"An awareness tool for violence and problematic working relationships during a PhD.":"Un outil de sensibilisation aux violences et aux relations de travail problématiques pendant le doctorat.";
 document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n);});
 document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
 document.querySelectorAll("[data-lang]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.lang===prefs.lang)));
 const selected=filter.value;filter.replaceChildren(new Option(t("allThemes"),""));
 const idx=prefs.lang==="en"?1:0;
 Object.keys(topics).sort((a,b)=>topics[a][idx].localeCompare(topics[b][idx],prefs.lang)).forEach(k=>filter.add(new Option(topics[k][idx],k)));
 filter.value=selected;render();
}
trigger.addEventListener("click",()=>{dialog.showModal();trigger.setAttribute("aria-expanded","true");document.querySelector("#close-pref").focus();});
document.querySelector("#close-pref").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>{trigger.setAttribute("aria-expanded","false");trigger.focus();});
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelectorAll("[data-lang]").forEach(el=>el.addEventListener("click",()=>{prefs.lang=el.dataset.lang;language();save();}));
document.querySelectorAll("button[data-theme]").forEach(el=>el.addEventListener("click",()=>{prefs.theme=el.dataset.theme;appearance();save();}));
document.querySelectorAll("[data-option]").forEach(el=>el.addEventListener("change",()=>{prefs[el.dataset.option]=el.checked;appearance();save();}));
document.querySelector("#enable-all").addEventListener("click",()=>{optionKeys.forEach(k=>prefs[k]=true);appearance();save();});
document.querySelector("#reset-all").addEventListener("click",()=>{optionKeys.forEach(k=>prefs[k]=false);appearance();save();});
darkMedia.addEventListener?.("change",()=>{if(prefs.theme==="system")appearance();});
filter.addEventListener("change",render);
document.querySelector("#print").addEventListener("click",()=>window.print());
appearance();language();
