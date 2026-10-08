const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') menu.classList.remove('open'); });

const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const form = document.getElementById('form');
const status = document.getElementById('status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.className = '';
  if (!form.checkValidity()) { status.textContent = 'Please fill in name, a valid email and message.'; status.className = 'err'; return; }
  const btn = form.querySelector('button');
  btn.disabled = true; status.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Failed');
    status.textContent = 'Thank you! Your message has been sent.'; status.className = 'ok';
    form.reset();
  } catch (err) {
    status.textContent = 'Could not send. Please call or WhatsApp us instead.'; status.className = 'err';
  } finally { btn.disabled = false; }
});
