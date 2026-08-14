document.addEventListener('DOMContentLoaded', function(){
  // highlight current nav link
  const links = document.querySelectorAll('nav a');
  const current = (window.location.pathname.split('/').pop() || 'index.html');
  links.forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });

  // Theme toggle (persists in localStorage)
  const themeToggleButtons = document.querySelectorAll('#theme-toggle');
  const root = document.documentElement;
  function setTheme(theme){
    if (theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', theme);
    themeToggleButtons.forEach(b => b.textContent = theme === 'dark' ? '☀️' : '🌙');
  }
  const saved = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(saved);
  themeToggleButtons.forEach(btn => btn.addEventListener('click', function(){
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(t);
  }));

  // Lightbox: create one global element
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  document.body.appendChild(lightbox);
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

  document.querySelectorAll('img.clickable').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      lightbox.innerHTML = '';
      const large = document.createElement('img');
      large.src = img.src;
      large.alt = img.alt || '';
      lightbox.appendChild(large);
      lightbox.classList.add('open');
    });
  });

  // Contact form: nicer inline feedback
  const form = document.getElementById('contact-form');
  if (form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const msg = form.querySelector('#message').value.trim();
      if (!name || !email || !msg) {
        alert('Please complete all fields.');
        return;
      }
      // demo success
      const note = document.createElement('div');
      note.className = 'form-note';
      note.textContent = 'Thanks! Your message was sent (demo).';
      note.style.marginTop = '.5rem';
      note.style.color = 'var(--accent)';
      form.appendChild(note);
      setTimeout(() => { note.remove(); form.reset(); }, 2500);
    });
  }
});
