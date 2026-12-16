(() => {
  const root=document.createElement('aside');root.id='mk-chat';root.setAttribute('aria-label','AI marketing assistant');
  root.innerHTML='<section id="mk-panel" hidden aria-label="Chat with AI"><div id="mk-head"><div><strong>AI Growth Assistant</strong><small>Powered by Google Gemini</small></div><button id="mk-close" type="button" aria-label="Close chat">×</button></div><div id="mk-log" role="log" aria-live="polite"></div><div id="mk-suggestions"><button type="button">SEO, AEO &amp; GEO</button><button type="button">Compare pricing plans</button><button type="button">Free growth audit</button></div><form id="mk-form"><input id="mk-input" aria-label="Your message" placeholder="Ask about marketing…" maxlength="1000" required><button id="mk-send" type="submit">Send</button></form><div id="mk-foot">AI can make mistakes. Messages are sent to Google; avoid sensitive data. <a href="#contact">Contact us</a> · <button id="mk-reset" type="button">Clear chat</button></div></section><button id="mk-launch" type="button" aria-expanded="false" aria-controls="mk-panel">✦ Ask AI</button>';
  document.body.append(root);
  const $=id=>document.getElementById(id), panel=$('mk-panel'),launch=$('mk-launch'),log=$('mk-log'),input=$('mk-input'),send=$('mk-send'),reset=$('mk-reset');
  let history=[],busy=false;
  function add(text,cls=''){const el=document.createElement('div');el.className='mk-msg '+cls;el.textContent=text;log.append(el);log.scrollTop=log.scrollHeight;return el;}
  function welcome(){add('Hi! 👋 I’m your AI growth assistant. Ask me about SEO, AI search, paid ads, pricing or a free growth audit.');}
  welcome();
  function toggle(open){panel.hidden=!open;launch.setAttribute('aria-expanded',String(open));if(open)input.focus();else launch.focus();}
  launch.onclick=()=>toggle(panel.hidden);$('mk-close').onclick=()=>toggle(false);
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false);});
  root.querySelector('a').onclick=()=>toggle(false);
  reset.onclick=()=>{if(!busy){history=[];log.replaceChildren();welcome();}};
  async function ask(text){text=text.trim();if(!text||busy)return;busy=true;send.disabled=true;reset.disabled=true;input.value='';add(text,'mk-user');const pending=add('Thinking…');const messages=[...history.slice(-10),{role:'user',text}];
    try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages}),signal:AbortSignal.timeout(25000)});const data=await response.json();if(!response.ok||!data.reply)throw new Error(data.error||'AI is unavailable.');pending.textContent=data.reply;history=[...messages,{role:'model',text:data.reply}];}
    catch(e){pending.textContent=e.name==='TimeoutError'?'The request timed out. Please try again.':(e.message||'Unable to connect. Please try again.');pending.classList.add('mk-error');}
    finally{busy=false;send.disabled=false;reset.disabled=false;log.scrollTop=log.scrollHeight;if(!panel.hidden)input.focus();}
  }
  $('mk-form').onsubmit=e=>{e.preventDefault();ask(input.value);};
  root.querySelectorAll('#mk-suggestions button').forEach(b=>b.onclick=()=>ask(b.textContent));
})();