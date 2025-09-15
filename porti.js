function enviarWhats(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const mensagem = document.getElementById("mensagem").value;
  const telefone = '5585986807272';

  
  if (!nome || !mensagem) {
    alert('Por favor, preencha todos os campos!');
    return;
  }

  const texto = `Olá, meu nome é ${nome}, e ${mensagem}`;
  const msgFormatada = encodeURIComponent(texto);

  const url = `https://wa.me/${telefone}?text=${msgFormatada}`;
  
  window.open(url, "_blank");
}


function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  updateThemeIcon(newTheme);
  
 
  try {
    localStorage.setItem('theme', newTheme);
  } catch (e) {
    console.log('LocalStorage não disponível');
  }
}


function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  updateThemeIcon(newTheme);
  
  
  try {
    localStorage.setItem('theme', newTheme);
  } catch (e) {
    console.log('LocalStorage não disponível');
  }
}


// Inicializar tema ao carregar a página
function initializeTheme() {
  let savedTheme = 'dark'; // tema padrão
  
  // Tentar recuperar tema salvo
  try {
    savedTheme = localStorage.getItem('theme') || 'dark';
  } catch (e) {
    console.log('LocalStorage não disponível, usando tema padrão');
  }
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

// Smooth scroll para os links do menu
function initializeSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
  initializeTheme();
  initializeSmoothScroll();
});

// Função adicional para animações (opcional)
function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observar elementos para animação
  document.querySelectorAll('.sobre-caixa, .projetos-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}