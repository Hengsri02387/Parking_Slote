// SmartPark chat assistant
(() => {
  const fab = document.createElement('button'), box = document.createElement('section');
  fab.className = 'chat-fab'; fab.textContent = 'Ask AI';
  box.className = 'chat'; box.hidden = true; box.setAttribute('aria-label', 'Chat assistant');
  box.innerHTML = '<header>SmartPark assistant<button type="button" aria-label="Close chat">×</button></header><div class="chat-log" aria-live="polite"></div><form class="chat-in"><input class="input" maxlength="1000" placeholder="Ask about parking…" aria-label="Message"><button class="btn primary">Send</button></form>';
  document.body.append(fab, box);
  const log = box.querySelector('.chat-log'), form = box.querySelector('form'), input = form.querySelector('input'), send = form.querySelector('button');
  const history = [];
  const add = (text, me) => { const p = document.createElement('p'); p.textContent = text; if (me) p.className = 'me'; log.append(p); log.scrollTop = log.scrollHeight; return p; };
  add('Hi! Ask me about free spaces, prices or your booking.');
  const toggle = open => { box.hidden = !open; fab.hidden = open; if (open) input.focus(); };
  fab.onclick = () => toggle(true);
  box.querySelector('header button').onclick = () => toggle(false);
  form.onsubmit = async e => {
    e.preventDefault();
    const text = input.value.trim(); if (!text || send.disabled) return;
    add(text, true); input.value = ''; send.disabled = true;
    history.push({ role: 'user', content: text });
    const wait = add('…');
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-9) }) });
      const d = await r.json(); if (!r.ok) throw new Error(d.error);
      wait.textContent = d.reply; history.push({ role: 'assistant', content: d.reply });
    } catch (err) { wait.textContent = err.message || 'Could not reach the server.'; history.pop(); }
    send.disabled = false; log.scrollTop = log.scrollHeight;
  };
})();
