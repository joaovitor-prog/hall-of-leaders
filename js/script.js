const gallery = document.getElementById("gallery");

const leaders = [
  {
    name: "Joseph Stalin",
    wiki: "Joseph_Stalin",
    role: "Secretário-Geral do Partido Comunista da URSS",
    crime: "Expurgos, gulags e milhões de mortos.",
    bio: "Secretário-geral do Partido Comunista soviético. Consolidou o poder por meio de expurgos internos, repressão política e campos de trabalho forçado."
  },
  {
    name: "Benito Mussolini",
    wiki: "Benito_Mussolini",
    role: "Ditador Fascista da Itália",
    crime: "Fascismo, repressão e genocídio colonial.",
    bio: "Fundador do fascismo italiano. Governou a Itália com autoritarismo, censura e violência estatal entre 1922 e 1943."
  },
  {
    name: "Adolf Hitler",
    wiki: "Adolf_Hitler",
    role: "Chanceler e Führer da Alemanha Nazista",
    crime: "Genocídio, nazismo, holocausto e inúmeros crimes de guerra.",
    bio: "Líder do Partido Nazista e chanceler da Alemanha. Responsável pela Segunda Guerra Mundial e pelo extermínio sistemático de milhões de pessoas."
  },
  {
    name: "Mao Tse Tung",
    wiki: "Mao_Tse_Tung",
    role: "Líder da República Chinesa",
    crime: "Políticas que resultaram em milhões de mortes.",
    bio: "Fundador da República Popular da China e líder do Partido Comunista Chinês. Suas campanhas políticas, como o Grande Salto Adiante e a Revolução Cultural, causaram fome em massa, repressão política e milhões de mortes."
  },
  {
    name: "Abdul Hamid II",
    wiki: "Abdul_Hamid_II",
    role: "Sultão do Império Otomano",
    crime: "Massacres, repressão política e perseguição a minorias.",
    bio: "Sultão otomano entre 1876 e 1909. Seu governo foi marcado por autoritarismo, censura e pelos massacres de populações armênias no final do século XIX."
  },
  {
    name: "Idi Amin Dada",
    wiki: "Idi_Amin_Dada",
    role: "Ditador de Uganda",
    crime: "Repressão política, perseguição étnica e violência estatal.",
    bio: "Governou Uganda após um golpe militar em 1971. Seu regime foi responsável por execuções em massa, perseguição a grupos étnicos e colapso institucional do Estado."
  },
  {
    name: "Augusto Pinochet",
    wiki: "Augusto_Pinochet",
    role: "General do Exército Chileno e Ditador do Chile",
    crime: "Violações dos direitos humanos, tortura, assassinato, desaparecimentos forçados e exílio forçado",
    bio: "Chegou ao poder após o golpe militar de 1973. Liderou uma ditadura marcada por repressão sistemática, prisões políticas, tortura e coordenação internacional de perseguição a opositores."
  },
  {
    name: "Pol Pot",
    wiki: "Pol_Pot",
    role: "Khmer Vermelho - Camboja",
    crime: "Genocídio Cambojano.",
    bio: "Chefe do regime comunista do Camboja entre 1975 e 1979. Implantou uma política radical de engenharia social que resultou na morte de aproximadamente um quarto da população do país."
  },
  {
    name: "Saddam Hussein",
    wiki: "Saddam_Hussein",
    role: "Presidente do Iraque",
    crime: "Crimes de guerra e repressão interna.",
    bio: "Governou o Iraque entre 1979 e 2003. Seu regime foi marcado por repressão política, uso de armas químicas contra civis e guerras regionais."
  },
  {
    name: "Warren Gamaliel Harding",
    wiki: "Warren_G._Harding",
    role: "29º Presidente dos EUA",
    crime: "Escândalo Teapot Dome (corrupção no governo).",
    bio: "Presidente dos EUA entre 1921 e 1923. Seu mandato ficou marcado pelo escândalo Teapot Dome, um dos maiores casos de corrupção política da história americana."
  },
  {
    name: "Richard Nixon",
    wiki: "Richard_Nixon",
    role: "37º Presidente dos EUA",
    crime: "Abuso de poder e obstrução da justiça.",
    bio: "Presidente entre 1969 e 1974. Renunciou após o escândalo Watergate, envolvendo espionagem política e encobrimento por parte do governo."
  },
  {
    name: "Francisco Franco",
    wiki: "Francisco_Franco",
    role: "Ditador da Espanha",
    crime: "Execuções, repressão política e censura.",
    bio: "Governou a Espanha de 1939 até sua morte em 1975. Seu regime autoritário reprimiu opositores políticos, minorias regionais e manteve forte controle sobre a sociedade."
  },
  {
    name: "Leopoldo II da Bélgica",
    wiki: "Leopoldo_II_da_Bélgica",
    role: "Rei dos Belgas",
    crime: "Genocídio no Estado Livre do Congo e trabalho forçado",
    bio: "Monarca belga que controlou pessoalmente o Estado Livre do Congo. Seu regime colonial foi responsável por trabalho forçado, mutilações e milhões de mortes."
  },
  {
    name: "Vladimir Lenin",
    wiki: "Vladimir_Lenin",
    role: "Chefe de Governo da Rússia Soviética",
    crime: "Repressão política e responsável pelo Terror Vermelho",
    bio: "Líder da Revolução Russa de 1917 e fundador do Estado soviético. Implementou políticas de repressão a opositores durante a Guerra Civil Russa."
  },
  {
    name: "Napoleão Bonaparte",
    wiki: "Napoleão_Bonaparte",
    role: "Imperador Francês",
    crime: "Guerras de expansão europeia.",
    bio: "Governante francês no início do século XIX. Conduziu campanhas militares que remodelaram a Europa e resultaram em milhões de mortes."
  },
  {
    name: "Jorge Rafael Videla",
    wiki: "Jorge_Rafael_Videla",
    role: "Ditador da Argentina",
    crime: "Golpe de estado, sequestros, tortura, assassinato e violação dos direitos humanos.",
    bio: "Chefiou a ditadura militar argentina entre 1976 e 1981. Seu governo promoveu sequestros, tortura e assassinatos de opositores."
  },
  {
    name: "Emílio Garrastazu Médici",
    wiki: "Emílio_Garrastazu_Médici",
    role: "28º Presidente do Brasil",
    crime: "Repressão política e violações de direitos humanos.",
    bio: "Presidente durante o período mais repressivo da ditadura militar brasileira. Seu governo intensificou a censura, tortura e perseguição política."
  },
  {
    name: "Costa e Silva",
    wiki: "Costa_e_Silva",
    role: "27º Presidente do Brasil",
    crime: "Suspensão de garantias constitucionais.",
    bio: "Presidente entre 1967 e 1969. Foi responsável pela promulgação do Ato Institucional nº 5, que ampliou os poderes repressivos do regime militar."
  },
  {
    name: "Getúlio Vargas",
    wiki: "Getulio_Vargas",
    role: "17º Presidente do Brasil. Ditador do Estado Novo.",
    crime: "Autoritarismo e repressão política.",
    bio: "Governou o Brasil em diferentes períodos. Durante o Estado Novo (1937 a 1945), instaurou uma ditadura com censura, perseguição política e centralização do poder."
  },
  {
    name: "Humberto Castelo Branco",
    wiki: "Humberto_Castelo_Branco",
    role: "26º Presidente do Brasil. Primeiro ditador da ditadura militar brasileira.",
    crime: "Institucionalização da ditadura militar.",
    bio: "Primeiro presidente do regime militar brasileiro após o golpe de 1964. Responsável pela edição dos Atos Institucionais iniciais que restringiram direitos políticos."
  },
  {
    name: "Imperador Hirohito",
    wiki: "Hirohito",
    role: "Imperador do Japão",
    crime: "Massacres na China, Coreia e Sudeste Asiático.",
    bio: "Imperador do Japão durante a Segunda Guerra Mundial. Seu papel direto nos crimes de guerra é debatido, mas seu reinado esteve associado às campanhas militares e atrocidades cometidas pelo Império Japonês."
  },
];

const FALLBACK_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";


async function fetchLeaderImage(wikiTitle) {
  try {
    const res = await fetch(
      `https://pt.wikipedia.org/api/rest_v1/page/summary/${wikiTitle}`
    );
    const data = await res.json();

    return data.thumbnail?.source || FALLBACK_IMAGE;
  } catch (err) {
    console.error("Erro ao buscar imagem:", wikiTitle);
    return FALLBACK_IMAGE;
  }
}


async function renderGallery() {
  for (const leader of leaders) {
    const imageUrl = await fetchLeaderImage(leader.wiki);

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${imageUrl}" alt="${leader.name}">
      <div class="info">
        <h2>${leader.name}</h2>
        <p>${leader.role}</p>
        <p><em>${leader.crime}</em></p>
      </div>

      <div class="tooltip">
      <strong>${leader.name}</strong><br>
      ${leader.bio || "Registro biográfico indisponível."}
      </div>
    `;

    gallery.appendChild(card);
  }
}

renderGallery();

const cursor = document.getElementById("cursor");

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";

    createTrail(mouseX, mouseY);
});

function createTrail (x, y) {
    const trail = document.createElement("div");
    trail.className = "cursor-trail";
    document.body.appendChild(trail);

    trail.style.left = x + "px";
    trail.style.top = y + "px";

    setTimeout(() => {
        trail.remove();
    }, 600);
}

const deathData = [
  { name: "Mao Tse Tung", deaths: 45 },
  { name: "Joseph Stalin", deaths: 20 },
  { name: "Adolf Hitler", deaths: 17 },
  { name: "Pol Pot", deaths: 2 },
  { name: "Idi Amin Dada", deaths: 0.5 }
];

const chart = document.getElementById("deathChart");

deathData.forEach(leader => {
  const row = document.createElement("div");
  row.className = "death-row";

  const name = document.createElement("div");
  name.className = "death-name";
  name.textContent = leader.name;

  const skulls = document.createElement("div");
  skulls.className = "skulls";

  const count = Math.min(Math.round(leader.deaths), 60);

  for (let i = 0; i < count; i++) {
    const skull = document.createElement("span");
    skull.className = "skull";
    skull.textContent = "💀";
    skulls.appendChild(skull);
  }

  row.appendChild(name);
  row.appendChild(skulls);
  chart.appendChild(row);
});

/* scroll reveal */
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

const deathScaleData = [
  {
    name: "Adolf Hitler",
    estimate: "≈ 17.000.000",
    deaths: 17000000,
    comparison: "Equivalente à população atual da Holanda"
  },
  {
    name: "Joseph Stalin",
    estimate: "≈ 20.000.000",
    deaths: 20000000,
    comparison: "Equivalente à população do Chile"
  },
  {
    name: "Mao Tse Tung",
    estimate: "≈ 45.000.000",
    deaths: 45000000,
    comparison: "Equivalente à população da Espanha"
  },
  {
    name: "Leopoldo II",
    estimate: "≈ 10.000.000",
    deaths: 10000000,
    comparison: "Equivalente à população de Portugal"
  }
];

const deathScaleContainer = document.getElementById("deathScaleContainer");

function renderDeathScale() {
  deathScaleData.forEach(entry => {
    const row = document.createElement("div");
    row.className = "scale-row";

    const marksPerUnit = 250000;
    const totalMarks = Math.round(entry.deaths / marksPerUnit);
    const groups = Math.ceil(totalMarks / 5);

    let visual = "";

    for (let i = 0; i < groups; i++) {
      visual += `
        <div class="mark-group">
          <span class="mark">|</span>
          <span class="mark">|</span>
          <span class="mark">|</span>
          <span class="mark">|</span>
          <span class="mark">|</span>
        </div>
      `;
    }

    row.innerHTML = `
      <div class="scale-header">
        <span>${entry.name}</span>
        <span>${entry.estimate}</span>
      </div>
      <div class="scale-visual">${visual}</div>
      <div class="scale-comparison">
      Cada marca representa aproximadamente 250 mil pessoas.
      <br>${entry.comparison}</div>
      </div>
    `;

    document.getElementById("deathScaleContainer").appendChild(row);
  });
}

renderDeathScale();

/* friccao */
const steps = document.querySelectorAll(".friction-step");
const section = document.getElementById("friction");

window.addEventListener("scroll", () => {
  const rect = section.getBoundingClientRect();
  const scrollProgress = Math.min(
    Math.max(-rect.top / (rect.height - window.innerHeight), 0),
    1
  );

  const totalSteps = steps.length;
  const weightedProgress = Math.pow(scrollProgress, 1.6); // 👈 PESO
  const currentStep = Math.floor(weightedProgress * totalSteps);

  steps.forEach((step, i) => {
    step.style.opacity = i === currentStep ? 1 : 0;
  });
});

const phrases = document.querySelectorAll(".language-item");

phrases.forEach(item => {
  const phrase = item.querySelector(".phrase");

  item.addEventListener("mouseenter", () => {
    phrase.classList.add("echo-effect");
  });

  item.addEventListener("mouseleave", () => {
    phrase.classList.remove("echo-effect");
  });
});

/* mensagens */
document.querySelectorAll(".language-item").forEach(item => {
  const echo = item.querySelector(".echo");
  const leaders = item.dataset.leaders;

  if (!leaders) return;

  const tooltip = document.createElement("div");
  tooltip.className = "echo-tooltip";
  tooltip.textContent = leaders;

  echo.appendChild(tooltip);
});


/* sons */
const toggle = document.getElementById("sound-toggle");
const sound = document.getElementById("ambient-sound");

let soundEnabled = false;


sound.volume = 0.10;

toggle.addEventListener("click", () => {
  if (!soundEnabled) {
    sound.play();
    toggle.textContent = "SOM: LIGADO";
  } else {
    sound.pause();
    toggle.textContent = "SOM: DESLIGADO";
  }

  soundEnabled = !soundEnabled;
});

setInterval(() => {
  if (!soundEnabled) return;
  sound.volume = 0.1 + Math.random() * 0.05;
}, 3000);

