// Curated study sources. v = video channels, b = standard books, l = free courses [label, url].
// Topic-level links are generated as search links, so they never go dead.
const RES={
"Engineering Mathematics":{v:["Gate Smashers","Neso Academy"],b:["Discrete Mathematics and Its Applications: Kenneth Rosen","Introduction to Linear Algebra: Gilbert Strang","A First Course in Probability: Sheldon Ross"],l:[["MIT 18.06 Linear Algebra","https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"],["Harvard Stat 110 Probability","https://projects.iq.harvard.edu/stat110"]]},
"Digital Logic":{v:["Neso Academy","Gate Smashers"],b:["Digital Design: M. Morris Mano"],l:[]},
"Computer Organization":{v:["Gate Smashers","Neso Academy"],b:["Computer Organization: Hamacher","Computer Organization and Design: Patterson and Hennessy"],l:[]},
"Programming and Data Structures":{v:["Jenny's Lectures","Abdul Bari"],b:["The C Programming Language: Kernighan and Ritchie","Data Structures Using C: Reema Thareja"],l:[]},
"Algorithms":{v:["Abdul Bari","Gate Smashers"],b:["Introduction to Algorithms: CLRS"],l:[["MIT 6.006 Introduction to Algorithms","https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"]]},
"Theory of Computation":{v:["Gate Smashers","Neso Academy"],b:["Introduction to Automata Theory: Hopcroft, Motwani, Ullman"],l:[]},
"Compiler Design":{v:["Gate Smashers","Neso Academy"],b:["Compilers: Principles, Techniques and Tools (Dragon Book)"],l:[]},
"Operating Systems":{v:["Gate Smashers","Neso Academy"],b:["Operating System Concepts: Silberschatz, Galvin, Gagne","Modern Operating Systems: Tanenbaum"],l:[]},
"DBMS":{v:["Gate Smashers","Jenny's Lectures"],b:["Database System Concepts: Silberschatz, Korth, Sudarshan"],l:[]},
"Computer Networks":{v:["Gate Smashers","Neso Academy"],b:["Computer Networking, A Top-Down Approach: Kurose and Ross","Data Communications and Networking: Forouzan"],l:[]},
"Software Engineering":{v:["Gate Smashers","Neso Academy"],b:["Software Engineering: Roger Pressman","Software Engineering: Ian Sommerville"],l:[]}};
const yt=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const lk=(t,u)=>`<a target="_blank" rel="noopener" href="${u}">${t}</a>`;
function topicLinks(s,t){const r=RES[s]||{v:["Gate Smashers"]},e=encodeURIComponent(t);
return [...r.v.map(c=>lk("Video: "+c,yt(c+" "+t))),lk("Notes: GeeksforGeeks","https://www.google.com/search?q=site:geeksforgeeks.org+"+e),lk("Notes: GATE Vidyalay","https://www.gatevidyalay.com/?s="+e),lk("PYQs: GATE Overflow","https://gateoverflow.in/search?q="+e),lk("Course: NPTEL",yt("NPTEL "+t))].join("")}
function resFor(u){const r=RES[u.s]||{b:[],l:[]};
return `<div class="row rs">${topicLinks(u.s,u.sub)}</div><p class="mu">Books: ${r.b.join(" · ")}</p>${r.l.length?`<div class="row rs">${r.l.map(x=>lk(x[0],x[1])).join("")}</div>`:""}<p class="mu">Video and notes links open a search for this topic, so they always work. Channel picks are the ones GATE aspirants commonly recommend.</p>`}
function resView(){return `<h1>Resources</h1><p class="mu">Har subject ke best video channels, standard books aur free courses. Har topic ke neeche ready links hain.</p>`+D.map(s=>{const r=RES[s[0]];return `<div class="sc" style="padding:16px"><h3>${s[0]}</h3><div class="row rs">${r.v.map(c=>lk("Channel: "+c,yt(c+" "+s[0]+" GATE"))).join("")}${r.l.map(x=>lk(x[0],x[1])).join("")}</div><p class="mu" style="margin:4px 0 8px">Books: ${r.b.join(" · ")}</p>${s[1].map(t=>`<details style="border-top:1px solid var(--bd);padding:8px 0"><summary style="cursor:pointer">${t[0]}</summary><div class="row rs" style="margin-top:8px">${topicLinks(s[0],t[0])}</div></details>`).join("")}</div>`}).join("")}
