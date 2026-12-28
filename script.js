const articles = [
 {id:"web-server",title:"How Does a Web Server Work?",category:"Cloud & Infrastructure",date:"DEC 2026",read:"7 MIN READ",excerpt:"Follow an HTTP request from a browser to a server, and understand the roles of web, application and database tiers.",tags:["HTTP","Apache","Nginx","IIS"],file:"articles/web-server.html"},
 {id:"siem",title:"SIEM Explained: From Log Collection to Detection",category:"Security Operations",date:"DEC 2026",read:"8 MIN READ",excerpt:"Understand how security information and event management platforms collect, correlate and surface security-relevant activity.",tags:["SIEM","Logs","Detection"],file:"articles/siem.html"},
 {id:"vulnerability",title:"Vulnerability Management: A Lifecycle View",category:"Vulnerability Management",date:"DEC 2026",read:"9 MIN READ",excerpt:"Explore the continuous process of discovering, assessing, prioritizing, remediating and validating vulnerabilities.",tags:["Nessus","CVSS","Remediation"],file:"articles/vulnerability-management.html"},
 {id:"entra",title:"Authentication vs. Authorization",category:"Identity & Access",date:"DEC 2026",read:"6 MIN READ",excerpt:"Separate two foundational identity concepts and see how they work together to protect organizational resources.",tags:["IAM","MFA","Identity"],file:"articles/authentication-authorization.html"},
 {id:"https",title:"HTTP vs. HTTPS: What Actually Changes?",category:"Networking",date:"DEC 2026",read:"5 MIN READ",excerpt:"Learn how TLS protects data in transit, what a certificate establishes and why HTTPS is essential.",tags:["TLS","HTTPS","Certificates"],file:"articles/http-https.html"},
 {id:"cloud",title:"Understanding the Cloud Shared Responsibility Model",category:"Cloud & Infrastructure",date:"DEC 2026",read:"7 MIN READ",excerpt:"Understand how security responsibilities are divided between cloud providers and customers across service models.",tags:["Azure","IaaS","PaaS"],file:"articles/shared-responsibility.html"}
];
const grid=document.getElementById("articleGrid"),search=document.getElementById("searchInput"),filter=document.getElementById("categoryFilter"),empty=document.getElementById("emptyState");
function render(){
 const term=search.value.trim().toLowerCase(),cat=filter.value;
 const shown=articles.filter(a=>(cat==="all"||a.category===cat)&&[a.title,a.category,a.excerpt,...a.tags].join(" ").toLowerCase().includes(term));
 grid.innerHTML=shown.map(a=>`<a class="article-card" href="${a.file}"><div class="article-meta"><span class="article-category">${a.category.toUpperCase()}</span><span>${a.date}</span></div><h3>${a.title}</h3><p>${a.excerpt}</p><div class="article-foot"><span>${a.read}</span><span>↗</span></div></a>`).join("");
 empty.hidden=shown.length!==0;
}
search.addEventListener("input",render);filter.addEventListener("change",render);render();
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{filter.value=btn.dataset.category;search.value="";render();document.getElementById("latest").scrollIntoView({behavior:"smooth"});}));
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open);});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const answers=document.querySelectorAll("#answers button"),feedback=document.getElementById("feedback"),reset=document.getElementById("resetQuiz");
answers.forEach(btn=>btn.addEventListener("click",()=>{
 answers.forEach(b=>b.disabled=true);
 if(btn.dataset.answer==="b"){btn.classList.add("correct");feedback.innerHTML="<strong>Correct approach.</strong> Review the sign-in record (IP, location, device, authentication method and risk details), then correlate audit logs and related activity. Based on the evidence and incident procedure, take proportionate containment steps and document the investigation.";}
 else{btn.classList.add("incorrect");document.querySelector('[data-answer="b"]').classList.add("correct");feedback.innerHTML="<strong>Not the best first step.</strong> Preserve context and validate the activity before choosing a response. Review sign-in details and correlate related events; follow your organization's incident-response process for containment.";}
 reset.hidden=false;
}));
reset.addEventListener("click",()=>{answers.forEach(b=>{b.disabled=false;b.classList.remove("correct","incorrect")});feedback.textContent="";reset.hidden=true;});
