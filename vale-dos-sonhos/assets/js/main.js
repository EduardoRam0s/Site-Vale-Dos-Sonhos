
// Utilidades
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

// Ano no rodapé
(function setYear(){ const y = $('#year'); if (y) y.textContent = new Date().getFullYear(); })();

// Menu hamburguer
(function menuToggle(){
  const btn = $('#hamburger');
  const menu = $('#menu');
  if(!btn || !menu) return;
  btn.addEventListener('click', ()=>{
    menu.classList.toggle('is-open');
  });
})();

// Carousel simples (fade)
(function carousel(){
  const slides = $$('.hero__slide');
  if(!slides.length) return;
  let idx = 0;
  const activate = i => {
    slides.forEach(s=>s.classList.remove('is-active'));
    slides[i].classList.add('is-active');
  };
  activate(0);
  setInterval(()=>{
    idx = (idx + 1) % slides.length;
    activate(idx);
  }, 5000);
})();

// Interseção para revelar cards com direções específicas
(function revealCards(){
  const cards = $$('.card[data-enter]');
  if(!cards.length) return;
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: .25});
  cards.forEach(c=>obs.observe(c));
})();

// Handlers de formulário (demo sem backend)
(function forms(){
  const contact = $('#contactForm');
  if(contact){
    contact.addEventListener('submit', (e)=>{
      e.preventDefault();
      $('#contactResult').innerHTML = '<div class="notice">Recebemos sua mensagem. Em breve entraremos em contato. ✅</div>';
      contact.reset();
    });
  }

  const login = $('#loginForm');
  if(login){
    login.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(login).entries());
      if(!data.email || !data.senha){
        $('#loginResult').textContent = 'Preencha e-mail e senha.';
        return;
      }
      // Mock de sucesso
      $('#loginResult').innerHTML = '<div class="notice">Login efetuado (exemplo). Bem-vindo(a)! 🔐</div>';
      login.reset();
    });
  }

  const signup = $('#signupForm');
  if(signup){
    signup.addEventListener('submit',(e)=>{
      e.preventDefault();
      const req = ['nome','telefone','email','cpf','senha'];
      const data = Object.fromEntries(new FormData(signup).entries());
      const missing = req.filter(k=>!data[k] || String(data[k]).trim()==='');
      if(missing.length){
        $('#signupResult').textContent = 'Preencha todos os campos obrigatórios.';
        return;
      }
      $('#signupResult').innerHTML = '<div class="notice">Cadastro enviado com sucesso (exemplo). ✅</div>';
      signup.reset();
    });
  }
})();
