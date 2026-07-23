/* ============================================================
   scripts.js – Leo Fretes e Mudanças
   SEM CURSOR PERSONALIZADO
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ---------- PRELOADER ----------
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', function () {
    preloader.classList.add('hide');
  });
  setTimeout(() => {
    preloader.classList.add('hide');
  }, 2500);

  // ---------- PARTÍCULAS ----------
  function createParticles() {
    const container = document.getElementById('particles-bg');
    if (!container) return;
    const count = 60;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 4 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDuration = Math.random() * 30 + 20 + 's';
      particle.style.animationDelay = Math.random() * 20 + 's';
      const colors = ['#0066FF', '#7C3AED', '#EC4899', '#06B6D4', '#FF6B35'];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      container.appendChild(particle);
    }
  }
  createParticles();

  // ---------- NAVBAR ----------
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    const backTop = document.getElementById('backTop');
    if (currentScroll > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  });

  // ---------- BACK TO TOP ----------
  document.getElementById('backTop').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------- MENU MOBILE ----------
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('open');
      menuToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
    });
    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        if (menuToggle) menuToggle.textContent = '☰';
      });
    });
  }

  // ---------- SCROLL REVEAL ----------
  const revealElements = document.querySelectorAll(
    '.service-card, .process-step, .area-card, .stat-item, .vehicle-info, .diff-box, .gallery-item, .faq-item, .contact-grid > *'
  );
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    revealObserver.observe(el);
  });

  // ---------- CONTADORES ----------
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    const trigger = document.querySelector('.stats');
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      countersAnimated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            counter.textContent = target + (target === 24 ? 'h' : target === 100 ? '%' : '+');
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current);
          }
        }, 30);
      });
    }
  }
  window.addEventListener('scroll', animateCounters);
  window.addEventListener('load', animateCounters);

  // ---------- FAQ ----------
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.parentElement;
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // ---------- LIGHTBOX ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  if (lightbox && lightboxImg) {
    document.querySelectorAll('.gallery-item img').forEach(img => {
      img.addEventListener('click', function () {
        lightboxImg.src = this.src;
        lightboxImg.alt = this.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === this) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // ---------- WHATSAPP COM MENSAGEM AUTOMÁTICA ----------
  function openWhatsApp(message) {
    const phone = '5515991043888';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }

  // Mensagem automática que será enviada
  const whatsappMessage = 'Olá! Gostaria de solicitar um orçamento de frete e mudança. O Assistente da Leo Fretes me encaminhou até você. Aguardo retorno. Atenciosamente.';

  // Adicionar evento a todos os botões WhatsApp
  const whatsappFloat = document.getElementById('whatsappFloat');
  if (whatsappFloat) {
    whatsappFloat.addEventListener('click', function(e) {
      e.preventDefault();
      openWhatsApp(whatsappMessage);
    });
  }

  const whatsappNav = document.getElementById('whatsappNav');
  if (whatsappNav) {
    whatsappNav.addEventListener('click', function(e) {
      e.preventDefault();
      openWhatsApp(whatsappMessage);
    });
  }

  const whatsappHero = document.getElementById('whatsappHero');
  if (whatsappHero) {
    whatsappHero.addEventListener('click', function(e) {
      e.preventDefault();
      openWhatsApp(whatsappMessage);
    });
  }

  const whatsappContact = document.getElementById('whatsappContact');
  if (whatsappContact) {
    whatsappContact.addEventListener('click', function(e) {
      e.preventDefault();
      openWhatsApp(whatsappMessage);
    });
  }

  // ---------- CHATBOT ----------
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotWindow = document.getElementById('chatbotWindow');
  const chatbotClose = document.getElementById('chatbotClose');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSend = document.getElementById('chatbotSend');

  let chatOpen = false;
  let userName = '';
  let waitingForName = true;

  if (chatbotToggle && chatbotWindow) {
    chatbotToggle.addEventListener('click', function () {
      chatOpen = !chatOpen;
      chatbotWindow.classList.toggle('open', chatOpen);
      if (chatOpen && chatbotMessages.children.length === 0) {
        addBotMessage('📋 Olá! Seja bem-vindo ao canal de atendimento da Leo Fretes e Mudanças.<br><br>Somos uma empresa especializada em fretes e mudanças, com compromisso, pontualidade e transparência em cada serviço prestado.<br><br>Para iniciarmos um atendimento personalizado, poderia nos informar o seu nome?');
        waitingForName = true;
      }
    });

    if (chatbotClose) {
      chatbotClose.addEventListener('click', function () {
        chatOpen = false;
        chatbotWindow.classList.remove('open');
      });
    }

    function addUserMessage(text) {
      const div = document.createElement('div');
      div.className = 'user-msg';
      div.textContent = text;
      chatbotMessages.appendChild(div);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function addBotMessage(text) {
      const div = document.createElement('div');
      div.className = 'bot-msg';
      div.innerHTML = text;
      chatbotMessages.appendChild(div);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function processChatbotInput(input) {
      const msg = input.trim();

      if (waitingForName) {
        userName = msg;
        waitingForName = false;
        addBotMessage(`✅ Muito prazer em conhecê-lo, <strong>${userName}</strong>! Agradecemos pelo contato.<br><br>Para que possamos atendê-lo com excelência, por favor, selecione uma das opções abaixo digitando o número correspondente:<br><br>1 – Solicitar orçamento<br>2 – Telefones para contato<br>3 – WhatsApp<br>4 – Nossos serviços<br>5 – Área de atuação<br>6 – Veículo e capacidade<br>7 – Horário de funcionamento<br>8 – E-mail para contato<br>9 – Encerrar atendimento`);
        return;
      }

      const responses = {
        '1': `📋 *Orçamento, ${userName}:*<br>Entre em contato pelo WhatsApp (15) 99104-3888 ou (71) 992309086.`,
        '2': `📞 *Telefones, ${userName}:*<br>(15) 99104-3888<br>(71) 99230-9086<br>Estamos à disposição para atendê-lo.`,
        '3': `🤖 *Assistente da Leo Fretes - Conexão Imediata*<br><br>Olá, <strong>${userName}</strong>! Estou conectando você ao canal mais rápido de atendimento da Leo Fretes.<br><br>📱 *WhatsApp:*<br>Clique no botão verde flutuante no canto inferior direito ou acesse diretamente:<br>🔗 https://wa.me/5515991043888<br><br>⚡ *Status:* Canal disponível 24 horas para atendimento prioritário.<br><br></em>`,
        '4': `🚚 *Nossos Serviços, ${userName}:*<br>Oferecemos fretes, mudanças, transporte de cargas, entregas rápidas, coletas e transporte comercial em Sorocaba, Votorantim e Itu.`,
        '5': `📍 *Área de Atuação, ${userName}:*<br>Sorocaba • Votorantim • Itu • Éden • Aparecidinha`,
        '6': `🚛 *Veículo, ${userName}:*<br>KIA BONGO 2012, capacidade de 2,5m a 3m, peso máximo de 1400 kg. Manutenção em dia e seguro incluso.`,
        '7': `🕒 *Horário de Funcionamento, ${userName}:*<br>Atendimento 24 horas, todos os dias da semana. Estamos sempre prontos para atendê-lo.`,
        '8': `📧 *E-mail, ${userName}:*<br>leandrosantana45@gmail.com<br>Fique à vontade para nos escrever.`,
        '9': `👋 *Até logo, ${userName}!*<br>Agradecemos pelo contato. Foi um prazer atendê-lo. Conte sempre conosco!`
      };

      const lowerMsg = msg.toLowerCase();

      if (responses[msg]) {
        addBotMessage(responses[msg]);
        if (msg === '9') {
          setTimeout(() => {
            chatOpen = false;
            chatbotWindow.classList.remove('open');
            waitingForName = true;
            userName = '';
          }, 2500);
        }
        return;
      }

      if (lowerMsg.includes('orçamento') || lowerMsg.includes('preço') || lowerMsg.includes('valor')) {
        addBotMessage(`📋 *Orçamento:* Entre em contato pelo WhatsApp (15) 99104-3888. Responderemos rapidamente!`);
      } else if (lowerMsg.includes('whatsapp') || lowerMsg.includes('zap')) {
        addBotMessage(`💬 *WhatsApp:* https://wa.me/5515991043888`);
      } else if (lowerMsg.includes('telefone') || lowerMsg.includes('contato') || lowerMsg.includes('número')) {
        addBotMessage(`📞 (15) 99104-3888 | (71) 99230-9086`);
      } else if (lowerMsg.includes('serviço') || lowerMsg.includes('frete') || lowerMsg.includes('mudança')) {
        addBotMessage(`🚚 Fretes, mudanças, transportes, entregas, coletas e comercial em Sorocaba, Votorantim e Itu.`);
      } else if (lowerMsg.includes('área') || lowerMsg.includes('cidade') || lowerMsg.includes('local') || lowerMsg.includes('região')) {
        addBotMessage(`📍 Atendemos: Sorocaba, Votorantim, Itu, Éden (Sorocaba) e Aparecidinha (Sorocaba).`);
      } else if (lowerMsg.includes('veículo') || lowerMsg.includes('bongo') || lowerMsg.includes('caminhão')) {
        addBotMessage(`🚛 KIA BONGO 2012. Capacidade: 2,5m a 3m. Peso máximo: 1400 kg.`);
      } else if (lowerMsg.includes('horário') || lowerMsg.includes('hora') || lowerMsg.includes('funciona')) {
        addBotMessage(`🕒 Atendimento 24 horas, todos os dias. Estamos sempre prontos!`);
      } else if (lowerMsg.includes('email') || lowerMsg.includes('e-mail')) {
        addBotMessage(`📧 leandrosantana45@gmail.com`);
      } else if (lowerMsg.includes('obrigado') || lowerMsg.includes('valeu') || lowerMsg.includes('tchau') || lowerMsg.includes('adeus')) {
        addBotMessage(`🙏 Agradecemos o contato, ${userName}! Foi um prazer atendê-lo. Até logo!`);
      } else {
        addBotMessage(`🤔 Desculpe, não entendi, ${userName}. Por favor, digite um número de 1 a 9 ou palavras como "orçamento", "whatsapp", "telefone", "serviço", "área", "veículo", "horário" ou "email".`);
      }
    }

    function handleChatSend() {
      const text = chatbotInput.value.trim();
      if (!text) return;
      addUserMessage(text);
      chatbotInput.value = '';
      setTimeout(() => processChatbotInput(text), 400);
    }

    if (chatbotSend) {
      chatbotSend.addEventListener('click', handleChatSend);
    }
    if (chatbotInput) {
      chatbotInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') handleChatSend();
      });
    }
  }

  console.log('🚀 Leo Fretes e Mudanças • Site carregado com sucesso!');
});