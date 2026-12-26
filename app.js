const $ = id => document.getElementById(id);
const messagesEl = $("messages"), input = $("messageInput"), sendBtn = $("sendBtn");
let history = JSON.parse(localStorage.getItem("aiko-history") || "[]");
let prefs = JSON.parse(localStorage.getItem("aiko-prefs") || "{}");

function applyPrefs(){
  $("displayName").textContent = prefs.name || "Aiko";
  $("nameInput").value = prefs.name || "Aiko";
  $("language").value = prefs.language || "Auto (Hindi + English)";
  $("theme").value = prefs.theme || "rose";
  $("outfit").value = prefs.outfit || "";
  document.body.dataset.theme = prefs.theme || "rose";
  document.title = (prefs.name || "Aiko") + " — AI Chat";
}
function addBubble(role, text){
  const div = document.createElement("div");
  div.className = "bubble " + (role === "user" ? "user" : "aiko");
  if(role !== "user"){
    const who = document.createElement("span"); who.className = "who"; who.textContent = prefs.name || "Aiko"; div.appendChild(who);
  }
  div.appendChild(document.createTextNode(text));
  messagesEl.appendChild(div); messagesEl.scrollTop = messagesEl.scrollHeight;
}
function renderHistory(){
  messagesEl.innerHTML = "";
  if(!history.length){ addBubble("assistant","Hi! Main Aiko hoon. 😊 Tum Hindi ya English, jis language mein chaaho baat kar sakte ho."); return; }
  history.forEach(m=>addBubble(m.role,m.content));
}
async function send(){
  const text = input.value.trim(); if(!text || sendBtn.disabled) return;
  input.value = ""; history.push({role:"user",content:text}); addBubble("user",text);
  sendBtn.disabled = true; sendBtn.textContent = "…";
  const wait = document.createElement("div"); wait.className="bubble aiko"; wait.textContent=(prefs.name||"Aiko")+" is typing…"; messagesEl.appendChild(wait); messagesEl.scrollTop=messagesEl.scrollHeight;
  try{
    const language = (prefs.language || "").startsWith("Hindi") ? "Hindi" : (prefs.language || "").startsWith("English") ? "English" : "Auto";
    const response = await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history.slice(-20),language})});
    const data = await response.json(); wait.remove();
    if(!response.ok) throw new Error(data.error || "Connection error");
    history.push({role:"assistant",content:data.reply}); addBubble("assistant",data.reply);
    localStorage.setItem("aiko-history",JSON.stringify(history.slice(-100)));
  }catch(e){wait.remove();addBubble("assistant","AI connection abhi nahi ho paaya. Server setup check karke dobara try karo.");console.error(e);}
  finally{sendBtn.disabled=false;sendBtn.textContent="➤";input.focus();}
}
$("sendBtn").addEventListener("click",send);
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}});
$("settingsOpen").onclick=()=>$("settings").showModal();
$("settingsClose").onclick=()=>$("settings").close();
$("saveSettings").onclick=()=>{
  prefs={name:$("nameInput").value.trim()||"Aiko",language:$("language").value,theme:$("theme").value,outfit:$("outfit").value.trim()};
  localStorage.setItem("aiko-prefs",JSON.stringify(prefs));applyPrefs();$("settings").close();renderHistory();
};
$("clearChat").onclick=()=>{if(confirm("Clear this device's Aiko chat history?")){history=[];localStorage.removeItem("aiko-history");renderHistory();}};
applyPrefs();renderHistory();
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(console.warn));