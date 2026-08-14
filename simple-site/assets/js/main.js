document.addEventListener('DOMContentLoaded', function(){
  const links = document.querySelectorAll('nav a');
  const current = (window.location.pathname.split('/').pop() || 'index.html');
  links.forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });

  const form = document.getElementById('contact-form');
  if (form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks! Your message was sent (demo only).');
      form.reset();
    });
  }
});
