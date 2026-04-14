
document.addEventListener('DOMContentLoaded', () => {

  const langUA = {
      nav: {
          list: ['Каталізатори', 'Моделі', "Тарифи", "Зв'язок", 'FAQ'],
          btnAdm: "НАПИСАТИ АДМІНІСТРАТОРУ"
      },
      about: {
          titleFirstLine: 'Маркетингове',
          titleSecondLine: 'digital-',
          titleThirdLine: "ком'юніті",
          subtitle: 'У спільноті реалізуються маркетингові проєкти, сфокусовані на роботі з digital-трафіком, масштабуванні, стратегічному медіаплануванні, influence-маркетингу та системному управлінні воронками.',
          btnNext: "Перейти"
      },
      models: {
        title: ['BI-ETL', 'GTM-процеси', "Growth-моделі", "PLG-продукти"],
        spans: ['у digital-проєктах','у digital-проєктах','у digital-проєктах','у digital-проєктах'],
        descr: ['BI-ETL— масштабований інструмент для посилення аналітики в маркетингових проєктах. Ми вибудовуємо архітектуру даних під завдання digital-проєктів: автоматизуємо збір, обробку та інтеграцію інформації для масштабованих воронок і стійкого зростання.', "GTM-процеси — це структурований підхід до виведення продуктів і рішень на ринок. У спільноті вибудувані стратегії запуску, позиціювання, сегментація та воронки. Акцент на узгодженості команд, BI-аналітиці та масштабуванні забезпечує передбачуване зростання й контроль над результатами.", "Growth-моделі — ефективний інструмент для побудови стійкого розвитку проєктів. У спільноті розробляються та впроваджуються моделі, які допомагають оптимізувати процеси залучення й утримання клієнтів, підвищуючи конверсію та масштабованість проєктних рішень.", "PLG-продукти — стратегічний формат зростання, заснований на цінності продукту. У спільноті формується та впроваджується система практик, що забезпечує органічне зростання, високу залученість і довгострокове утримання користувачів через продуктовий досвід."]
      },
      services: {
        title: 'Каталізатори',
        titleText: 'Драйвери системного зростання',
        itemTitle: ["AI-система", "Декомпозиція завдань", "Масштабувані проекти"],
        descr: [
          "Інтелектуальна система всередині ком'юніті кратно посилює ефективність команд, автоматизує процеси та допомагає досягати сильних результатів.",
          "Спільнота декомпозує завдання, структуруючи їх на послідовні етапи, що забезпечує прозорість робочих процесів та прискорює досягнення цільових результатів.",
          "Спільнота розвиває масштабні комерційні проекти із високим профітом. Учасники впроваджують ефективні моделі та досягають стійких результатів.",
        ],
      },
      // tarifs: {
      //   title: 'Тарифи',
      //   tarifTitle: ['Digitalization проектів', 'Digitalization процесів', 'Digitalization BI-моделей', 'Digitalization проектів', 'Digitalization процесів', 'Digitalization BI-моделей'],
      //   tarifDescr: ["Систематизація процесів", "Автоматизація процесів", "Масштабування процесів", "Систематизація процесів", "Автоматизація процесів", "Масштабування процесів"],
      //   tarifList: [ 
      //   ["Розбір кейсів і рекламних кампаній від медіабаєрів.", "Інструменти та шаблони для запуску і оптимізації зв’язок.", "Доступ до бібліотеки із навчальними курсами.", "Доступ до бібліотеки з гайдами по офферам і аналітиці.", "Майстер-класи та воркшопи для покращення результатів.", "Участь у командних маркетингових проєктах.", "Зворотний зв’язок від наставників.", "Чат ком’юніті для обміну досвідом."], 
      //   ["Все, що входить у пакет Silver.", "Ексклюзивний доступ до кейсів з масштабування.", "Доступ до систем автоматизації трафіку.", "Розширені аналітичні інструменти і звіти.", "Участь у стратегічних сесіях і воркшопах.", "Пріоритетна підтримка.", "Доступ до закритих партнерських проєктів."], 
      //   ["Усі переваги пакетів Silver і Gold.", "Доступ до інструментів автоматизації і ВI-аналітики.", "Ексклюзивні кейси зі складних вертикалей і гео.", "Доступ до перевірених BPMN-моделей.", "Запрошення на закриті зустрічі, воркшопи та стратсесії.", "Повний доступ до всіх внутрішніх ресурсів і тренінгів.", "Пріоритет у запуску нових проєктів і партнерств."],
      //   ["Розбір кейсів і рекламних кампаній від медіабаєрів.", "Інструменти та шаблони для запуску і оптимізації зв’язок.", "Доступ до бібліотеки із навчальними курсами.", "Доступ до бібліотеки з гайдами по офферам і аналітиці.", "Майстер-класи та воркшопи для покращення результатів.", "Участь у командних маркетингових проєктах.", "Зворотний зв’язок від наставників.", "Чат ком’юніті для обміну досвідом."], 
      //   ["Все, що входить у пакет Silver.", "Ексклюзивний доступ до кейсів з масштабування.", "Доступ до систем автоматизації трафіку.", "Розширені аналітичні інструменти і звіти.", "Участь у стратегічних сесіях і воркшопах.", "Пріоритетна підтримка.", "Доступ до закритих партнерських проєктів."], 
      //   ["Усі переваги пакетів Silver і Gold.", "Доступ до інструментів автоматизації і ВI-аналітики.", "Ексклюзивні кейси зі складних вертикалей і гео.", "Доступ до перевірених BPMN-моделей.", "Запрошення на закриті зустрічі, воркшопи та стратсесії.", "Повний доступ до всіх внутрішніх ресурсів і тренінгів.", "Пріоритет у запуску нових проєктів і партнерств."]],
      //   price: ["Членський внесок: $10", "Членський внесок: $25", "Членський внесок: $50"],
      //   btn: ["Підписатися", "Підписатися", "Підписатися"]
      // },
      contacts: {
        firstTitle: 'Перетворюємо',
        secondTitle: 'ідеї та дії',
        thirdTitle: "на",
        fourthTitle: "зростання",
        descr: "Форма нижче – для зв'язку з командою спільноти",
        btn: "Надіслати",
        full: "Перетворюємо ідеї та дії",
        editSecondLine: "iдeї та",
        editThirdLine: "дії на",
        editFourthLine: 'зростання',
        errorMessage: ['Обязательное поле','Обязательное поле','Обязательное поле']
      },
      faq: {
        title: 'Часті запитання:',
        items: [
          {
            q: 'Коли починається курс?',
            a: 'доступ відкривається за день до старту потоку, щонеділі о 21:00',
          },
          {
            q: 'Скільки триває потік?',
            a: '5 тижнів, можна пройти 1, 3 або 6 потоків',
          },
          {
            q: 'Чи можна тренуватись у зручний час?',
            a: 'так, тренування у записі',
          },
        ],
      },
  }

  const langENG = {
    nav: {
        list: ['Catalysts', 'Models', "Tariffs", "Contact", 'FAQ'],
        btnAdm: ["WRITE TO THE ADMINS"]
    },
    about: {
        titleFirstLine: 'Digital',
        titleSecondLine: 'marketing',
        titleThirdLine: "community",
        subtitle: 'The community implements marketing projects focused on digital traffic, scaling, strategic media planning, influence marketing, and systematic funnel management.',
        btnNext: "Options"
    },
    models: {
        title: ['BI-ETL', 'GTM processes', "Growth models", "PLG-products"],
        spans: ['in digital projects','in digital projects','in digital projects','in digital projects'],
        descr: ['BI-ETL is a scalable tool for strengthening analytics in marketing projects. We build a data architecture for digital projects: we automate the collection, processing, and integration of information for scalable funnels and sustainable growth.', "GTM processes are a structured approach to bringing products and solutions to market. The community has built launch strategies, positioning, segmentation, and funnels. The emphasis on team alignment, BI analytics, and scaling ensures predictable growth and control over results.", "Growth models are an effective tool for building sustainable project development. The community develops and implements models that help optimize customer acquisition and retention processes, increasing the conversion and scalability of project solutions.", "PLG products are a strategic growth format based on product value. The community develops and implements a system of practices that ensures organic growth, high engagement, and long-term user retention through product experience."]
    },
    services: {
        title: 'Catalyzers',
        titleText: 'System growth drivers',
        itemTitle: ["AI system", "Task decomposition", "Scalable projects"],
        descr: [
          "An intelligent system within the community that greatly amplifies team performance, automates processes, and helps deliver strong results.",
          "The community breaks tasks into sequential stages, ensuring transparency of work processes and accelerating the achievement of target results.",
          "The community develops large-scale commercial projects with high profit. Participants implement effective models and achieve sustainable results.",
        ],
    },
    // tarifs: {
    //     title: 'Tariffs',
    //     tarifTitle: ['Digitalization of projects', 'Digitalization of processes', 'Digitalization of BI models', 'Digitalization of projects', 'Digitalization of processes', 'Digitalization of BI models'],
    //     tarifDescr: ["Systematization of processes", "Automation of processes", "Scaling of processes", "Systematization of processes", "Automation of processes", "Scaling of processes"],
    //     tarifList: [ 
    //     ["Analysis of cases and advertising campaigns from media buyers.", "Tools and templates for launching and optimizing communications.", "Access to the library with training courses.", "Access to the library with guides on offers and analytics.", "Master classes and workshops to improve results.", "Participation in team marketing projects.", "Feedback from mentors.", "Community chat to share experiences."], 
    //     ["Everything included in the Silver package.", "Exclusive access to scaling cases.", "Access to traffic automation systems.", "Advanced analytical tools and reports.", "Participation in strategic sessions and workshops.", "Priority support.", "Access to closed partnership projects."], 
    //     ["All the benefits of Silver and Gold packages.", "Access to automation and BI analytics tools.", "Exclusive cases from complex verticals and geos.", "Access to proven BPMN models.", "Invitations to private meetings, workshops, and strat sessions.", "Full access to all internal resources and trainings.", "Priority in launching new projects and partnerships."],
    //     ["Analysis of cases and advertising campaigns from media buyers.", "Tools and templates for launching and optimizing communications.", "Access to the library with training courses.", "Access to the library with guides on offers and analytics.", "Master classes and workshops to improve results.", "Participation in team marketing projects.", "Feedback from mentors.", "Community chat to share experiences."], 
    //     ["Everything included in the Silver package.", "Exclusive access to scaling cases.", "Access to traffic automation systems.", "Advanced analytical tools and reports.", "Participation in strategic sessions and workshops.", "Priority support.", "Access to closed partnership projects."], 
    //     ["All the benefits of Silver and Gold packages.", "Access to automation and BI analytics tools.", "Exclusive cases from complex verticals and geos.", "Access to proven BPMN models.", "Invitations to private meetings, workshops, and strat sessions.", "Full access to all internal resources and trainings.", "Priority in launching new projects and partnerships."]],
    //     price: ["Membership fee: $10", "Membership fee: $25", "Membership fee: $50"],
    //     btn: ["Subscribe", "Subscribe", "Subscribe"]
    // },
    contacts: {
        firstTitle: 'Turning ideas',
        secondTitle: 'and actions',
        thirdTitle: "growth",
        fourthTitle: " ",
        descr: "Use the form below to contact the community team",
        btn: "Send",
        full: "Turning ideas and actions",
        editSecondLine: "and actions",
        editThirdLine: "into",
        editFourthLine: 'growth',
        errorMessage: ['Required field','Required field','Required field']
    },
    faq: {
      title: 'Frequently Asked Questions:',
      items: [
        {
          q: 'When does the course start?',
          a: 'Access opens one day before the start of the stream, every Sunday at 21:00.',
        },
        {
          q: 'How long does the stream last?',
          a: '5 weeks; you can complete 1, 3, or 6 streams.',
        },
        {
          q: 'Can I train at a convenient time?',
          a: 'Yes, the training sessions are recorded.',
        },
      ],
    },
  }


  const languages = {
    UA: langUA,
    EN: langENG,
  };



  function updateLang(langObj) {
      //header
      const navLinks = document.querySelectorAll('.header__link');
      const adminBtn = document.querySelector('.header__admin');
      const mobLinks = document.querySelectorAll('.header__link-mobile');
      const mobAdmBtn = document.querySelector('.header__admin-mobile');
      //about
      const titleFirst = document.getElementById('titleFirst');
      const titleSecond = document.getElementById('titleSecond');
      const titleThird = document.getElementById('titleThird');
      const subtitleAbout = document.getElementById('subtitleAbout');
      const btnAbout = document.getElementById('btn');
      //models
      const consaltingTitle = document.querySelectorAll('.consalting__title');
      const consaltingDescr = document.querySelectorAll('.consalting__description');
      //services
      const servicesTitle = document.querySelector('.services__title');
      const servicesTitleText = document.querySelector('.services__title-text');
      const servicesTitleItem = document.querySelectorAll('.services__item-title');
      const servicesDescr = document.querySelectorAll('.services__descr');
      //tarifs
      // const tarifTitle = document.getElementById('packages-Title');
      // const tarifItemTitle = document.querySelectorAll('.packages-item__title');
      // const tarifDescr = document.querySelectorAll('.packages-item__descr');
      // const tarifLists = document.querySelectorAll('.packages-item__list');
      // const tarifSub = document.querySelectorAll('.packages__new-price');
      // const tarifBtn = document.querySelectorAll('.packages__new-btn');
      // const tarifLargeSub = document.querySelectorAll('.packages-item__price');
      // const tarifLargeBtn = document.querySelectorAll('.packages-item__btn-span');


      //contacts
      const contactTitleFirst = document.getElementById('contact-first');
      const contactTitleFirstNew = document.querySelector('.contacts__title-first');

      const contactTitleSecond = document.getElementById('contact-second');
      const contactTitleSecondNew = document.querySelector('.contacts__title-second');

      const contactTitleThird = document.getElementById('contact-third');
      const contactTitleThirdNew = document.querySelector('.contacts__title-third');

      const contactTitleFourth = document.getElementById('contact-fourth');
      const contactTitleFourthNew = document.querySelector('.contacts__title-fourth');

      const contactTitleDescr = document.getElementById('contact-descr');


      const contactTitleDescription = document.querySelector('.contacts__descr');


     
      const contactsBtn= document.querySelector('[data-elem-id="1642972311122"]');
      const contactsButton= document.querySelector('.contacts__button');

      const contactsErrorMessage = document.querySelectorAll('.error-message');

      contactsErrorMessage.forEach((error, index) => {
        error.textContent = langObj.contacts.errorMessage[index];
      })
 


      // contactsBtn.setAttribute('data-field-buttontitle-value', `${langObj.contacts.btn}`);
      

      contactTitleFirstNew.textContent = langObj.contacts.firstTitle;
      contactTitleSecondNew.textContent = langObj.contacts.secondTitle;
      contactTitleThirdNew.textContent = langObj.contacts.thirdTitle;
      contactTitleFourthNew.textContent = langObj.contacts.fourthTitle;

      contactTitleDescription.textContent = langObj.contacts.descr;
      contactsButton.textContent = langObj.contacts.btn;

      //footer
      const footerAdmin = document.querySelector('.footer__admin');


      // header
      navLinks.forEach((link, index) => {
        link.textContent = langObj.nav.list[index];
      });
      adminBtn.textContent = langObj.nav.btnAdm;
      mobLinks.forEach((link, index) => {
        link.textContent = langObj.nav.list[index];
      });
      mobAdmBtn.textContent = langObj.nav.btnAdm;





      // about
      titleFirst.textContent = langObj.about.titleFirstLine;
      titleSecond.textContent = langObj.about.titleSecondLine;
      titleThird.textContent = langObj.about.titleThirdLine;
      subtitleAbout.textContent = langObj.about.subtitle;
      const btnAboutLabel = btnAbout.querySelector('.button-lm3ap57n-icon-right span');
      if (btnAboutLabel) {
        btnAboutLabel.textContent = langObj.about.btnNext;
      } else {
        btnAbout.textContent = langObj.about.btnNext;
      }

      //models
      consaltingTitle.forEach((titleElement, index) => {
        const h2 = titleElement;
        const span = h2.querySelector('.title-span');


        h2.childNodes[0].nodeValue = langObj.models.title[index]; 
        span.textContent = langObj.models.spans[index]; 
      });
      consaltingDescr.forEach((descr, index) => {
        descr.textContent = langObj.models.descr[index];
      })

      //services
      servicesTitle.textContent = langObj.services.title;
      servicesTitleText.textContent = langObj.services.titleText;
      servicesTitleItem.forEach((title, index) => {
        title.textContent = langObj.services.itemTitle[index];
      })
      servicesDescr.forEach((descr, index) => {
        descr.textContent = langObj.services.descr[index];
      })

  



      //tarifs
      // tarifTitle.textContent = langObj.tarifs.title;
      // tarifItemTitle.forEach((title, index) => {
      //   title.textContent = langObj.tarifs.tarifTitle[index];
      // })
      // tarifDescr.forEach((descr, index) => {
      //   descr.textContent = langObj.tarifs.tarifDescr[index];
      // })

      // tarifLists.forEach((ul, index) => {

      //   ul.innerHTML = '';

      //   const items = langObj.tarifs.tarifList[index];


      //   items.forEach(itemText => {
      //       const li = document.createElement('li');
      //       li.textContent = itemText;
      //       ul.appendChild(li);
      //   });
      // });
      // tarifSub.forEach((price, index) => {
      //   price.textContent = langObj.tarifs.price[index];
      // })
      // tarifBtn.forEach((btn, index) => {
      //   btn.textContent = langObj.tarifs.btn[index];
      // })


      // tarifLargeSub.forEach((price, index) => {
      //   price.textContent = langObj.tarifs.price[index];
      // })
      // tarifLargeBtn.forEach((btn, index) => {
      //   btn.textContent = langObj.tarifs.btn[index];
      // })




      //contacts
      // contactTitleFirst.textContent = langObj.contacts.firstTitle;
      // contactTitleSecond.textContent = langObj.contacts.secondTitle;
      // contactTitleThird.textContent = langObj.contacts.thirdTitle;
      // contactTitleFourth.textContent = langObj.contacts.fourthTitle;
      // contactTitleDescr.textContent = langObj.contacts.descr;

          
      if (window.innerWidth > 320 && window.innerWidth < 640) {
          


          if (contactTitleSecondNew) {
            contactTitleSecondNew.textContent = langObj.contacts.editSecondLine;
          }
          if (contactTitleThirdNew) {
            contactTitleThirdNew.textContent = langObj.contacts.editThirdLine;
          }
          if (contactTitleFourthNew) {
            contactTitleFourthNew.textContent = langObj.contacts.editFourthLine;
          }


          // if (contactTitleSecond) {
          //   contactTitleSecond.textContent = langObj.contacts.editSecondLine;
          // }
          // if (contactTitleThird) {
          //   contactTitleThird.textContent = langObj.contacts.editThirdLine;
          // }
          // if (contactTitleFourth) {
          //   contactTitleFourth.textContent = langObj.contacts.editFourthLine;
          // }
        }



      if (langObj.faq) {
        const faqTitle = document.querySelector('.faq-section__title-text');
        if (faqTitle) faqTitle.textContent = langObj.faq.title;
        langObj.faq.items.forEach((faqItem, index) => {
          const qEl = document.querySelector(`[data-faq-q="${index}"]`);
          const aEl = document.querySelector(`[data-faq-a="${index}"]`);
          if (qEl) qEl.textContent = faqItem.q;
          if (aEl) aEl.textContent = faqItem.a;
        });
      }

      //footer
      footerAdmin.textContent = langObj.nav.btnAdm;




  }

  function switchLanguage(langCode) {
    const langData = languages[langCode];
    if (!langData) return;

    localStorage.setItem('language', langCode);
    updateLang(langData); // твоя функция
  }
  const langChanged = localStorage.getItem('languageChanged') === 'true';
  const currentLang = localStorage.getItem('language') || 'EN';



    document.getElementById(`lang-${currentLang.toLowerCase()}`).checked = true;
    switchLanguage(currentLang);



     const radios = document.querySelectorAll('input[name="language"]');


    if (langChanged) {
        localStorage.removeItem('languageChanged');
        return;
    }
       // обработка смены языка
    radios.forEach(input => {
            input.addEventListener('change', () => {
            if (input.checked) {
                const newLang = input.value;
                const prevLang = localStorage.getItem('language');

                if (newLang !== prevLang) {
                localStorage.setItem('language', newLang);
                localStorage.setItem('languageChanged', 'true');
                location.reload();
                }
            }
        });
    });
});

