
const projects = [
  {
    name: "EcoLicenças",
    description: "Projeto em desenvolvimento com o objetivo de criar uma plataforma para auxiliar órgãos públicos no gerenciamento de processos de licenciamento ambiental. A proposta é permitir o cadastro de empreendimentos, acompanhamento de prazos, emissão de licenças e organização de documentos de forma digital e eficiente.",

    tag: "Web App",
    tech: ["HTML","CSS","JavaScript","Node.js","Banco de dados"],
    emoji: "🌿",
    color: "#D4E8D0",
    link: "#"
  },
  {
    name: "Sacolão Gestão",
    description: "Projeto em planejamento voltado para a gestão administrativa de um comércio do setor hortifruti. A ideia é desenvolver um sistema que permita o controle de notas fiscais, acompanhamento de entradas e saídas, organização de compras e análise de custos, contribuindo para uma melhor tomada de decisão.",
    tag: "Dashboard",
    tech:["JavaScript", "Chart.js","HTML","CSS"],
    
    emoji: "📊",
    color: "#D0DCF0",
    link: "#"
  },
  {
    name: "P2EVENTS",
    description: "Projeto em desenvolvimento com foco na criação de um aplicativo para divulgação de eventos locais. A proposta é permitir que usuários encontrem eventos culturais, festas e atividades na cidade, com informações organizadas como data, local e descrição.",
    tag: "Mobile UI",
    tech: ["React Native", "Figma", "Firebase"],
    emoji: "🎉",
    color: "#F0E8D0",
    link: "#"
  },
];


function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.style.setProperty("--i", index);

    card.innerHTML = `
      <div class="card-thumb" style="background:${project.color}">
        <span style="font-size:3.5rem">${project.emoji}</span>
      </div>
      <div class="card-body">
        <span class="card-tag">${project.tag}</span>
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <div class="card-footer">
          <div class="card-tech">
            ${project.tech.map(t => `<span>${t}</span>`).join("")}
          </div>
          <a href="${project.link}" class="btn-project" target="_blank" rel="noopener">
            Ver <i class="fas fa-arrow-right" style="font-size:0.7rem"></i>
          </a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}


function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}


function setupHeader() {
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });
}


function setupMobileMenu() {
  const btn    = document.getElementById("hamburger");
  const nav    = document.getElementById("mobileNav");
  const links  = nav.querySelectorAll(".mob-link");

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    btn.classList.toggle("open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}


function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 70; // altura do header fixo
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}


function setupActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach(s => observer.observe(s));
}


document.addEventListener("DOMContentLoaded", () => {
  renderProjects();    // 1. Gera os cards antes de observar
  setupReveal();       // 2. Observa todos os .reveal (incluindo os cards)
  setupHeader();       // 3. Efeito de scroll no header
  setupMobileMenu();   // 4. Menu hamburguer
  setupSmoothScroll(); // 5. Scroll suave
  setupActiveNav();    // 6. Destaque de navegação ativa
});


function setupCadastro() {
  const btnSubmit  = document.getElementById("btnSubmit");
  const btnNovo    = document.getElementById("btnNovo");
  const formCard   = document.getElementById("formCard");
  const formSuccess = document.getElementById("formSuccess");
  if (!btnSubmit) return;

  // Máscara de telefone: (00) 90000-0000
  const inputTel = document.getElementById("inputTelefone");
  inputTel.addEventListener("input", () => {
    let v = inputTel.value.replace(/\D/g, "").slice(0, 11);
    if (v.length > 6)      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    else if (v.length > 0) v = `(${v}`;
    inputTel.value = v;
  });

  // Validação
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function validateTel(tel) {
    return tel.replace(/\D/g, "").length >= 10;
  }

  function setError(inputId, erroId, msg) {
    const input = document.getElementById(inputId);
    const erro  = document.getElementById(erroId);
    if (msg) {
      input.classList.add("error");
      erro.textContent = msg;
      return false;
    } else {
      input.classList.remove("error");
      erro.textContent = "";
      return true;
    }
  }

  function validate() {
    const nome  = document.getElementById("inputNome").value.trim();
    const email = document.getElementById("inputEmail").value.trim();
    const tel   = document.getElementById("inputTelefone").value.trim();
    let valid = true;

    valid = setError("inputNome", "erroNome",
      !nome ? "Por favor, informe seu nome." :
      nome.length < 3 ? "Nome muito curto." : "") && valid;

    valid = setError("inputEmail", "erroEmail",
      !email ? "Por favor, informe seu e-mail." :
      !validateEmail(email) ? "E-mail inválido." : "") && valid;

    valid = setError("inputTelefone", "erroTelefone",
      !tel ? "Por favor, informe seu telefone." :
      !validateTel(tel) ? "Telefone inválido (mínimo 10 dígitos)." : "") && valid;

    return valid;
  }

  
  ["inputNome","inputEmail","inputTelefone"].forEach(id => {
    const erroId = "erro" + id.replace("input","");
    document.getElementById(id).addEventListener("input", () => {
      document.getElementById(id).classList.remove("error");
      document.getElementById(erroId).textContent = "";
    });
  });


  btnSubmit.addEventListener("click", () => {
    if (!validate()) return;

    // Simula envio
    btnSubmit.classList.add("loading");
    btnSubmit.querySelector("span").textContent = "Enviando...";

    setTimeout(() => {
      const nome = document.getElementById("inputNome").value.trim();
      document.getElementById("successNome").textContent = nome.split(" ")[0];

      formCard.style.display = "none";
      formSuccess.classList.add("show");
      btnSubmit.classList.remove("loading");
      btnSubmit.querySelector("span").textContent = "Enviar Solicitação";
    }, 1200);
  });

  
  btnNovo.addEventListener("click", () => {
    ["inputNome","inputEmail","inputTelefone","inputMensagem"].forEach(id => {
      document.getElementById(id).value = "";
    });
    formSuccess.classList.remove("show");
    formCard.style.display = "block";
  });
}

// Adicionar ao init
document.addEventListener("DOMContentLoaded", () => {
  setupCadastro();
});
