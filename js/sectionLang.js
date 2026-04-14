
const langObj = {
  UA: {
    packages: {
      title: "Формат участі",
      subtitle: "Діджиталізація, яка масштабує результат",
      list: [
        "<span>Playbook</span> з перевірених методологій масштабування",
        "Повний доступ до <span>бази навчальних курсів</span> та технічних гайдів",
        "<span>Готові сценарії</span> та <span>воркфлоу</span> для автоматизації процесів",
        "<span>Прямі ефіри</span> з розборами та <span>повний архів записів</span> сесій",
        "<span>Участь</span> та <span>Backstage-розбори</span> Growth Levers проєктів",
        "<span>Професійний чат</span> для нетворкінгу та обміну досвідом",
        "<span>Оперативна підтримка</span> та <span>зворотний зв’язок</span> від модераторів"
      ],
      btnPrice: "Членський внесок: $10",
      btnAction: "Стати учасником",
      sectionText: "Долучайся до манімейкінгової екосистеми спільноти"
    }
  },
  EN: {
    packages: {
      title: "Participation Format",
      subtitle: "Digitalization that scales results",
      list: [
        "<span>Playbook</span> of proven scaling methodologies",
        "Full access to <span>training courses library</span> and technical guides",
        "<span>Ready-made scenarios</span> and <span>workflows</span> for process automation",
        "<span>Live sessions</span> with analyses and <span>full archive recordings</span>",
        "<span>Participation</span> and <span>Backstage breakdowns</span> of Growth Levers projects",
        "<span>Professional chat</span> for networking and experience sharing",
        "<span>Operational support</span> and <span>feedback</span> from moderators"
      ],
      btnPrice: "Membership fee: $10",
      btnAction: "Join Now",
      sectionText: "Join the money-making community ecosystem"
    }
  }
};


function normalizeLangKey(code) {
  const u = String(code || "UA").toUpperCase();
  return u === "EN" ? "EN" : "UA";
}

function updatePackagesLang(language) {
  const key = normalizeLangKey(language);
  const obj = langObj[key]?.packages;
  if (!obj) return;

  const section = document.querySelector(".section__packages");
  if (!section) return;

  section.querySelector(".section-title").innerHTML = obj.title;
  section.querySelector(".section-subtitle").innerHTML = obj.subtitle;

  const list = section.querySelector(".section-list");
  list.innerHTML = "";
  obj.list.forEach(item => {
    const li = document.createElement("li");
    li.className = "list-item";
    li.innerHTML = item;
    list.appendChild(li);
  });

  section.querySelector(".btn-price").innerHTML = obj.btnPrice;
  section.querySelector(".btn").innerHTML = obj.btnAction;
  section.querySelector(".section-text").innerHTML = obj.sectionText;
}


document.addEventListener("DOMContentLoaded", () => {
  updatePackagesLang(localStorage.getItem("language"));
});

document.addEventListener("languageChanged", e => {
  const d = e.detail !== undefined && e.detail !== null ? e.detail : localStorage.getItem("language");
  updatePackagesLang(d);
});
