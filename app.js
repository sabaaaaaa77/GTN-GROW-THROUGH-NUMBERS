// document.addEventListener('DOMContentLoaded', function () {
//   const burgerBtn = document.querySelector('.burger-menu-btn');
//   const mainMenu = document.querySelector('.main-menu');

//   burgerBtn.addEventListener('click', () => {
//     mainMenu.classList.toggle('active');
//     burgerBtn.classList.toggle('is-active');

//     // accessibility
//     const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true' || false;
//     burgerBtn.setAttribute('aria-expanded', !isExpanded);
//   });
// });

document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.querySelector('.burger-menu-btn');
  const mainMenu = document.querySelector('.main-menu');
  const langBtn = document.getElementById('lang-btn');
  const langFlag = document.getElementById('lang-flag');

  // Burger menu toggle
  burgerBtn.addEventListener('click', () => {
    mainMenu.classList.toggle('active');
    burgerBtn.classList.toggle('is-active');
  });

  // Language switch
  let currentLang = 'ge';
  langBtn.addEventListener('click', () => {
    if (currentLang === 'ge') {
      langFlag.src = 'https://flagcdn.com/40x30/gb.png';
      currentLang = 'en';
    } else {
      langFlag.src = 'https://flagcdn.com/40x30/ge.png';
      currentLang = 'ge';
    }
  });
});





document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------
    // ელემენტების მოძიება (უსაფრთხოების შემოწმებით)
    // ---------------------------------------------
    const langBtn = document.getElementById('lang-btn');
    const langFlag = document.getElementById('lang-flag');
    
    // თუ ენის ღილაკი ან დროშა არ მოიძებნა, კოდი არ შესრულდება.
    if (!langBtn || !langFlag) {
        console.warn("Language switch elements (lang-btn or lang-flag) not found. Translation won't work.");
        return;
    }

    // ---------------------------------------------
    // 2. ენის ლექსიკონი (Translations)
    // ---------------------------------------------
    const translations = {
        // --- Header & Menu ---
        logo_name: { ka: "Re-Count", en: "Re-Count" },
        menu_viber: { ka: "💬 Viber", en: "💬 Viber" },
        menu_whatsapp: { ka: "📱 WhatsApp", en: "📱 WhatsApp" },
        menu_faq: { ka: "FAQ", en: "FAQ" },
        menu_about: { ka: "About Us", en: "About Us" },

        // --- CTA Section ---
        cta_title: { ka: "ბუალტერია, რომელიც იზრუნებს თქვენს ბიზნესზე.", en: "Accounting that takes care of your business." },
        cta_subtitle: { ka: "ჩვენთან თანამშრომლობით თქვენ გაიმარტივებთ ბუღალტრულ, ფინანსურ და საგადასახადო საკითხებს.", en: "Cooperating with us simplifies your accounting, financial, and tax matters." },
        cta_placeholder: { ka: "თქვენი ელ.ფოსტის მისამართი", en: "Your Email Address" },
        cta1: { ka: "უფასო კონსულტაცია", en: "Free Consultation" },
        cta_alt: { ka: "ან დაგვიკავშირდით პირდაპირ ოფისში", en: "Or contact us directly at the office" },

        // --- Hero Section ---
        hero_title:{ka:"მართე ფინანსები მარტივად და ეფექტურად",en:"Manage finances simply and effectively"},
        hero_subtitle: { ka: "ჩვენ გთავაზობთ სრულ ბუღალტრულ მომსახურებას მცირე და საშუალო ბიზნესისთვის.", en: "We offer full accounting services for small and medium businesses." },
        hero_btn: { ka: "სერვისების ნახვა", en: "View Services" }, 
       
        
        // --- Pricing Section ---
        pricing_title: { ka: "ჩვენი მომსახურება", en: "Our Services" },
        service_acc_title: { ka: "საბუღალტრო მომსახურება", en: "Accounting Services" },
        service_acc_desc: { ka: "ჩვენი ურზრუნველვყოფთ სანდო ბუღალტრულ მომსახურებას: ყოველდღიური ბუღალტრული ოპერაციების დამუშავება, შემოსავლებისა და ხარჯების კანონის შესაბამისად აღრიცხვა", en: "We ensure reliable accounting services: processing daily transactions, recording income and expenses in accordance with the law." },
        service_tax_title: { ka: "საგადასახადო მომსახურება", en: "Tax Services" },
        service_tax_desc: { ka: "ჩვენი ბუღალტერი დაგეხმარებათ ყველა საგადასახადო საკითხის მართვაში - დეკლარაციებიდან საგადასახადო რისკების შეფასებამდე. უზრუნველვყოფთ კანონმდებლობასთან შესაბამისობას და თავიდან აგაცილებთ ზედმეტ ხარჯებსა და ჯარიმებს იმუშაოთ უსაფრთხოდ და გამჭვირვალედ.", en: "Our accountant assists in managing all tax issues, from declarations to risk assessment, ensuring compliance and minimizing costs and penalties." },
        service_fin_title: { ka: "საფინანსო მომსახურება", en: "Financial Services" },
        service_fin_desc1: { ka: "გთავაზობთ ფინანსურ ანალიზს, ბიუჯეტირებას და თქვენი ბიზნესის საჭიროებაზე მორგებულ გადაწყვეტილებებს.ჩვენი ბუღალტერი დაგეხმარეაბთ ფინანსური პრობლემების დროულად იდენტიფიცირებასა და გადაჭრაში.შექმენით სტაბილური და გამჭირვალე ფინანსური სისტემა ჩვენთან თანამშრომლობით.", en: 
            "We offer financial analysis, budgeting, and customized solutions tailored to your business needs. Our accountant will help you identify and resolve financial issues in a timely manner."},


       
        btn_details: { ka: "დეტალურად", en: "Details" },

        // --- Trust Section / Testimonials ---
        stat_years: { ka: "გამოცდილების წელი", en: "Years of Experience" },
        stat_clients: { ka: "ბედნიერი კლიენტი", en: "Happy Clients" },
        stat_accuracy: { ka: "დეკლარაციის სიზუსტე", en: "Declaration Accuracy" },
        testimonials_title: { ka: "რას ამბობენ ჩვენზე კლიენტები", en: "What Our Clients Say" },
        quote_1: { ka: "Company-ს დახმარებით სრულად დავივიწყე საგადასახადო სირთულეები. ყოველთვის პროფესიონალები და დროულები არიან! ვურჩევ ყველას.", en: "With Company's help, I've completely forgotten about tax complexities. They are always professional and timely! I recommend them to everyone." },
        quote_1_name: { ka: "გიორგი ნიკოლაძე, მცირე ბიზნესის მფლობელი", en: "Giorgi Nikoladze, Small Business Owner" },
        quote_2: { ka: "ჩვენი ფინანსური აღრიცხვა ბევრად გამარტივდა. მათ იციან, როგორ გადაჭრან ნებისმიერი ბუღალტრული პრობლემა მინიმალურ დროში.", en: "Our financial accounting has become much simpler. They know how to solve any accounting problem in minimal time." },
        quote_2_name: { ka: "თამარ მჟავანაძე, სტარტაპის დირექტორი", en: "Tamar Mzhavanadze, Startup Director" },
        quote_3: { ka: "განსაკუთრებით მომწონს, რომ ყოველთვის განახლებული ინფორმაცია აქვთ კანონმდებლობის შესახებ. ეს უსაფრთხოების შეგრძნებას გვაძლევს.", en: "I especially like that they always have updated information about the law. This gives us a sense of security." },
        quote_3_name: { ka: "დავით კობახიძე, შპს 'ექსპერტის' მენეჯერი", en: "Davit Kobakhidze, Manager of LLC 'Expert'" },
 why_us_title: { ka: "რატომ ჩვენ?", en: "Why Us?" },
    card1_title: { ka: "სიზუსტე", en: "Accuracy" },
    card1_text: { ka: "ჩვენი გუნდი მუშაობს დეტალებზე და არ ტოვებს შეცდომის შანსს.", en: "Our team focuses on details and leaves no room for mistakes." },
    card2_title: { ka: "პროფესიონალიზმი", en: "Professionalism" },
    card2_text: { ka: "მხოლოდ გამოცდილი და სერტიფიცირებული სპეციალისტები.", en: "Only experienced and certified specialists." },
    card3_title: { ka: "დროის ეკონომია", en: "Time Efficiency" },
    card3_text: { ka: "ჩვენ ვზოგავთ თქვენს დროს და ვმუშაობთ მაქსიმალური ეფექტურობით.", en: "We save your time and work with maximum efficiency." },
        // --- Footer ---
        footer_about: { ka: "ჩვენი მიზანია, გავამარტივოთ თქვენი ფინანსური და საგადასახადო პროცესები, რომ თქვენი ბიზნესი მშვიდად განვითარდეს.", en: "Our goal is to simplify your financial and tax processes, allowing your business to grow peacefully." },
        footer_contact: { ka: "კონტაქტი", en: "Contact" },
        footer_links: { ka: "სწრაფი ბმულები", en: "Quick Links" },
        footer_services: { ka: "სერვისები", en: "Services" },
        footer_consult: { ka: "კონსულტაცია", en: "Consultation" },
        footer_rights: { ka: "ყველა უფლება დაცულია | Company", en: "All Rights Reserved | Company" }, 

            // --- ABOUT გვერდი ---
    about_title: { ka: "ჩვენ შესახებ", en: "About Us" },
    about_subtitle: { ka: "ჩვენი კომპანია სპეციალიზებულია საბუღალტრო და საგადასახადო მომსახურებაში, 13+ წლიანი გამოცდილებით.", en: "Our company specializes in accounting and tax services, with 13+ years of experience." },
    about_who: { ka: "ვინ ვართ ჩვენ", en: "Who We Are" },
    about_who_desc_1: { ka: "ჩვენ ვართ პროფესიონალ ბუღალტერთა გუნდი, რომელიც გთავაზობთ დისტანციურ ბუღალტრულ, საგადასახადო და ფინანსურ მომსახურებას საქართველოს მასშტაბით. ჩვენი მიზანია, დავეხმაროთ მცირე და საშუალო ბიზნესს ყველა სახის ბუღალტრული და ფინანსური პრობლემის გადაჭრაში, რომ შეძლოთ ყურადღება მიაქციოთ თქვენს ბიზნესის ზრდას და განვითარებას. ჩვენი ბუღალტრული მომსახურება დაფუძნებულია სიზუსტეზე, სანდოობაზე და პასუხისმგებლობაზე. ყოველი ფინანსური ოპერაცია სრულდება დეტალური ანალიზითა და კანონმდებლობის სრული დაცვით. ვმუშაობთ გამჭვირვალედ და უზრუნველვყოფთ, რომ თქვენი ბუღალტრული აღრიცხვა და საგადასახადო საკითხები იყოს სრულ წესრიგში. ჩვენთვის მნიშვნელოვანია, რომ ყველა კლიენტმა მიიღოს რეალური შედეგი — დროულად შევსებული დეკლარაციები, სწორად შედგენილი ანგარიშგება და ფინანსური უსაფრთხოება. ჩვენი დისტანციური ბუღალტრული მომსახურება გაძლევთ მოქნილობასა და კომფორტს — ყველა პროცესი ხორციელდება ონლაინ, უსაფრთხოდ და სწრაფად. აღარ გჭირდებათ ოფისში ბუღალტრის დაქირავება ან მუდმივი კონტროლი — ჩვენ ვზრუნავთ ყველაფერზე დისტანციურად, თქვენი ინტერესების დაცვით. გარდა საბუღალტრო აღრიცხვისა, ჩვენ ვეხმარებით კლიენტებს საგადასახადო დაგეგმვაში, დეკლარაციების შევსებასა და ყველა იმ საკითხის მოგვარებაში, რაც დაკავშირებულია საგადასახადო კანონმდებლობასთან. ჩვენი მიზანია თავიდან აგაცილოთ ზედმეტი ხარჯები, ჯარიმები და გაუგებრობები სახელმწიფო სტრუქტურებთან. ფინანსური მომსახურების მიმართულებით გთავაზობთ ანალიზს, ბიუჯეტირებას, ხარჯების ოპტიმიზაციასა და ფინანსურ პროგნოზირებას. ჩვენ ვეხმარებით ბიზნესებს ფინანსური გადაწყვეტილებების მიღებაში, რათა თავიდან აიცილონ პრობლემები და შექმნან სტაბილური საფუძველი მომავალი განვითარებისათვის. ჩვენ გვჯერა, რომ სანდო ბუღალტერი არის პარტნიორი, რომელიც არა მხოლოდ ბუღალტერიას აკეთებს, არამედ ხედავს მთელ სურათს და გეხმარებათ სწორი სტრატეგიული ნაბიჯების გადადგმაში. ამიტომაც ვქმნით ინდივიდუალურ მიდგომას თითოეული კლიენტისთვის - თქვენი საქმიანობის სპეციფიკის გათვალისწინებით ვაწყობთ ბუღალტრულ და საგადასახადო პროცესებს. ჩვენთან თანამშრომლობით თქვენ იღებთ სრულ ფინანსურ მხარდაჭერას — ზუსტ აღრიცხვას, დროულ დეკლარაციებს, საგადასახადო და ფინანსურ კონსულტაციას, რისკების მინიმიზაციას და მუდმივ კომუნიკაციას პროფესიონალ ბუღალტერთან. ჩვენი მიზანია თქვენი ფინანსური სიმშვიდე და ბიზნესის ზრდა. ჩვენ გვჯერა, რომ ბუღალტერია უნდა იყოს მარტივი, გამჭვირვალე და შედეგზე ორიენტირებული. ამიტომ, თუ ეძებთ სანდო პარტნიორს, რომელიც მართავს თქვენს ფინანსურ და საგადასახადო საკითხებს პასუხისმგებლობითა და ზუსტად - ჩვენ მზად ვართ ვიყოთ თქვენი გუნდის ნაწილი.", en: "We are a team of professional accountants offering remote accounting, tax, and financial services across Georgia. Our goal is to help small and medium businesses solve all types of accounting and financial problems so you can focus on growing and developing your business. Our accounting service is based on accuracy, reliability, and responsibility. Every financial transaction is completed with detailed analysis and full compliance with the law. We work transparently, ensuring your accounting records and tax matters are in complete order. We believe every client should receive real results—timely filled declarations, correctly prepared reports, and financial security. Our remote accounting service offers you flexibility and comfort—all processes are conducted securely and quickly online. You no longer need to hire an in-house accountant or worry about constant oversight; we handle everything remotely, protecting your interests. Beyond accounting, we assist clients with tax planning, declaration filing, and resolving issues related to tax legislation. Our goal is to save you from unnecessary costs, penalties, and misunderstandings with state structures. In financial services, we offer analysis, budgeting, cost optimization, and financial forecasting. We help businesses make informed financial decisions to prevent problems and create a stable foundation for future growth. We believe a trustworthy accountant is a partner who not only handles the books but sees the whole picture and helps you take the right strategic steps. Therefore, we create an individual approach for each client, tailoring accounting and tax processes to your specific business needs. By collaborating with us, you receive full financial support—accurate record-keeping, timely declarations, tax and financial consultation, risk minimization, and continuous communication with a professional accountant. Our goal is your financial peace and business growth. We believe accounting should be simple, transparent, and results-oriented. If you are looking for a reliable partner to manage your financial and tax issues responsibly and accurately, we are ready to be part of your team." },
    about_mission_h2: { ka: "ჩვენი მისია", en: "Our Mission" },
    about_mission_desc: { ka: "დავეხმაროთ კომპანიებს ფინანსურ სტაბილურობასა და განვითარებაში, უზრუნველვყოთ სიზუსტე, სანდოობა და ეფექტურობა ყველა მომსახურებაში.", en: "To help companies achieve financial stability and growth by ensuring accuracy, reliability, and efficiency in all services." },
    philosophy_title: { ka: "ჩვენი ფილოსოფია და ღირებულებები", en: "Our Philosophy and Values" },
    prof_title: { ka: "პროფესიონალიზმი და პასუხისმგებლობა", en: "Professionalism and Responsibility" },
    prof_desc: { ka: "ჩვენ ვართ პროფესიონალ ბუღალტერთა გუნდი, რომელიც გთავაზობთ დისტანციურ საბუღალტრო, საგადასახადო და ფინანსურ მომსახურებას საქართველოს მასშტაბით. ჩვენი მიზანია, დავეხმაროთ მცირე და საშუალო ბიზნესს ყველა სახის პრობლემის გადაჭრაში, რათა შეძლოთ ყურადღება მიაქციოთ თქვენს ბიზნესის ზრდას და განვითარებას.", en: "We are a team of professional accountants offering remote accounting, tax, and financial services across Georgia. Our goal is to help small and medium businesses solve all kinds of problems, allowing you to focus on the growth and development of your business." },
    comfort_title: { ka: "დისტანციური კომფორტი და უსაფრთხოება", en: "Remote Comfort and Security" },
    comfort_desc: { ka: "ჩვენი დისტანციური მომსახურება გაძლევთ მოქნილობასა და კომფორტს — ყველა პროცესი ხორციელდება ონლაინ, უსაფრთხოდ და სწრაფად. აღარ გჭირდებათ ოფისში ბუღალტრის დაქირავება ან მუდმივი კონტროლი. ჩვენ ვზრუნავთ ყველაფერზე დისტანციურად, თქვენი ინტერესების დაცვით.", en: "Our remote service offers you flexibility and comfort—all processes are conducted online, securely and quickly. You no longer need to hire an in-house accountant or worry about constant oversight. We take care of everything remotely, protecting your interests." },
    mission_statement_bold: { ka: "დავეხმაროთ კომპანიებს ფინანსურ სტაბილურობასა და განვითარებაში, უზრუნველვყოთ სიზუსტე, სანდოობა და ეფექტურობა ყველა მომსახურებაში. ჩვენ გვჯერა, რომ სანდო ბუღალტერი არის პარტნიორი, რომელიც ხედავს მთელ სურათს და გეხმარებათ სწორი სტრატეგიული ნაბიჯების გადადგმაში.", en: "To help companies achieve financial stability and growth by ensuring accuracy, reliability, and efficiency in all services. We believe a trustworthy accountant is a partner who sees the whole picture and helps you take the right strategic steps." },
    promise_title: { ka: "ჩვენი დაპირება", en: "Our Promise" },
    promise_1: { ka: "ზუსტი აღრიცხვა და დროული დეკლარაციები", en: "Accurate record-keeping and timely declarations" },
    promise_2: { ka: "რისკების მინიმიზაცია და კანონმდებლობასთან შესაბამისობა", en: "Risk minimization and legal compliance" },
    promise_3: { ka: "ინდივიდუალური საგადასახადო კონსულტაცია", en: "Individual tax consultation" },
    promise_4: { ka: "ფინანსური სიმშვიდე და გამჭვირვალობა", en: "Financial peace and transparency" }, 


     logo_name: { ka: "company", en: "Company" },
        menu_viber: { ka: "💬 Viber", en: "💬 Viber" },
        menu_whatsapp: { ka: "📱 WhatsApp", en: "📱 WhatsApp" },
        menu_faq: { ka: "FAQ", en: "FAQ" },
        menu_about: { ka: "ჩვენს შესახებ", en: "About Us" },
        footer_contact: { ka: "კონტაქტი", en: "Contact" },
        footer_links: { ka: "სწრაფი ბმულები", en: "Quick Links" },
        footer_services: { ka: "სერვისები", en: "Services" },
        footer_consult: { ka: "კონსულტაცია", en: "Consultation" },
        footer_about: { ka: "ჩვენი მიზანია, გავამარტივოთ თქვენი ფინანსური და საგადასახადო პროცესები, რომ თქვენი ბიზნესი მშვიდად განვითარდეს.", en: "Our goal is to simplify your financial and tax processes, allowing your business to grow peacefully." },
        footer_about_short: { ka: "ჩვენი მიზანია, გავამარტივოთ თქვენი ფინანსური და საგადასახადო პროცესები.", en: "Our goal is to simplify your financial and tax processes." },
        footer_rights: { ka: "&copy; 2025 ყველა უფლება დაცულია | Company", en: "&copy; 2025 All Rights Reserved | Company" },

        // --- INDEX გვერდი ---
        hero_title: { ka: "გაიმარტივე ბუღალტერია", en: "Simplify Your Accounting" },
        hero_subtitle: { ka: "ჩვენ გთავაზობთ სრულ ბუღალტრულ მომსახურებას მცირე და საშუალო ბიზნესისთვის.", en: "We offer full accounting services for small and medium businesses." },
        hero_btn: { ka: "სერვისების ნახვა", en: "View Services" },
        cta_title: { ka: "ბუღალტერია, რომელიც იზრუნებს თქვენს ბიზნესზე.", en: "Accounting that takes care of your business." },
        cta_subtitle: { ka: "ჩვენთან თანამშრომლობით თქვენ გაიმარტივებთ ბუღალტრულ, ფინანსურ და საგადასახადო საკითხებს.", en: "Cooperating with us simplifies your accounting, financial, and tax matters." },
        cta_placeholder: { ka: "თქვენი ელ.ფოსტის მისამართი", en: "Your Email Address" },
        cta_btn: { ka: "უფასო კონსულტაცია", en: "Free Consultation" },
        cta_alt: { ka: "ან დაგვიკავშირდით პირდაპირ ოფისში", en: "Or contact us directly at the office" },
        pricing_title: { ka: "ჩვენი მომსახურება", en: "Our Services" },
        btn_details: { ka: "დეტალურად", en: "Details" },
        service_acc_title: { ka: "საბუღალტრო მომსახურება", en: "Accounting Services" },
        service_acc_desc: { ka: "ჩვენი ურზრუნველვყოფთ სანდო ბუღალტრულ მომსახურებას: ყოველდღიური ბუღალტრული ოპერაციების დამუშავება, შემოსავლებისა და ხარჯების კანონის შესაბამისად აღრიცხვა", en: "We ensure reliable accounting services: processing daily transactions, recording income and expenses in accordance with the law." },
        service_tax_title: { ka: "საგადასახადო მომსახურება", en: "Tax Services" },
        service_tax_desc: { ka: "ჩვენი ბუღალტერი დაგეხმარებათ ყველა საგადასახადო საკითხის მართვაში - დეკლარაციებიდან საგადასახადო რისკების შეფასებამდე. უზრუნველვყოფთ კანონმდებლობასთან შესაბამისობას და თავიდან აგაცილებთ ზედმეტ ხარჯებსა და ჯარიმებს იმუშაოთ უსაფრთხოდ და გამჭვირვალედ.", en: "Our accountant assists in managing all tax issues, from declarations to risk assessment, ensuring compliance and minimizing costs and penalties." },
        service_fin_title: { ka: "საფინანსო მომსახურება", en: "Financial Services" },
        service_fin_desc: { ka: "ჩვენი ბუღალტერი დაგეხმარებათ ყველა საგადასახადო საკითხის მართვაში - დეკლარაციებიდან საგადასახადო რისკების შეფასებამდე. უზრუნველვყოფთ კანონმდებლობასთან შესაბამისობას და თავიდან აგაცილებთ ზედმეტ ხარჯებსა და ჯარიმებს იმუშაოთ უსაფრთხოდ და გამჭვირვალედ.", en: "Our accountant assists in managing all tax issues, from declarations to risk assessment, ensuring compliance and minimizing costs and penalties." },
        stat_years: { ka: "გამოცდილების წელი", en: "Years of Experience" },
        stat_clients: { ka: "ბედნიერი კლიენტი", en: "Happy Clients" },
        stat_accuracy: { ka: "დეკლარაციის სიზუსტე", en: "Declaration Accuracy" },
        testimonials_title: { ka: "რას ამბობენ ჩვენზე კლიენტები", en: "What Our Clients Say" },
        quote_1: { ka: '"Company-ს დახმარებით სრულად დავივიწყე საგადასახადო სირთულეები. ყოველთვის პროფესიონალები და დროულები არიან! ვურჩევ ყველას."', en: '"With Company\'s help, I\'ve completely forgotten about tax complexities. They are always professional and timely! I recommend them to everyone."' },
        quote_1_name: { ka: "გიორგი ნიკოლაძე, მცირე ბიზნესის მფლობელი", en: "Giorgi Nikoladze, Small Business Owner" },
        quote_2: { ka: '"ჩვენი ფინანსური აღრიცხვა ბევრად გამარტივდა. მათ იციან, როგორ გადაჭრან ნებისმიერი ბუღალტრული პრობლემა მინიმალურ დროში."', en: '"Our financial accounting has become much simpler. They know how to solve any accounting problem in minimal time."' },
        quote_2_name: { ka: "თამარ მჟავანაძე, სტარტაპის დირექტორი", en: "Tamar Mzhavanadze, Startup Director" },
        quote_3: { ka: '"განსაკუთრებით მომწონს, რომ ყოველთვის განახლებული ინფორმაცია აქვთ კანონმდებლობის შესახებ. ეს უსაფრთხოების შეგრძნებას გვაძლევს."', en: '"I especially like that they always have updated information about the law. This gives us a sense of security."' },
        quote_3_name: { ka: "დავით კობახიძე, შპს 'ექსპერტის' მენეჯერი", en: "Davit Kobakhidze, Manager of LLC 'Expert'" },

        // --- ABOUT გვერდი ---
        about_title: { ka: "ჩვენ შესახებ", en: "About Us" },
        about_subtitle: { ka: "ჩვენი კომპანია სპეციალიზებულია საბუღალტრო და საგადასახადო მომსახურებაში, 13+ წლიანი გამოცდილებით.", en: "Our company specializes in accounting and tax services, with 13+ years of experience." },
        about_who: { ka: "ვინ ვართ ჩვენ", en: "Who We Are" },
        about_who_desc_1: { ka: "ჩვენ ვართ პროფესიონალ ბუღალტერთა გუნდი, რომელიც გთავაზობთ დისტანციურ ბუღალტრულ, საგადასახადო და ფინანსურ მომსახურებას საქართველოს მასშტაბით... (მოკლედ, ეს არის სრული ტექსტი, რომელიც უკვე შეიყვანეთ)", en: "We are a team of professional accountants offering remote accounting, tax, and financial services across Georgia... (Briefly, this is the full text you've already entered)" },
        about_mission_h2: { ka: "ჩვენი მისია", en: "Our Mission" },
        about_mission_desc: { ka: "დავეხმაროთ კომპანიებს ფინანსურ სტაბილურობასა და განვითარებაში, უზრუნველვყოთ სიზუსტე, სანდოობა და ეფექტურობა ყველა მომსახურებაში.", en: "To help companies achieve financial stability and growth by ensuring accuracy, reliability, and efficiency in all services." },
        philosophy_title: { ka: "ჩვენი ფილოსოფია და ღირებულებები", en: "Our Philosophy and Values" },
        prof_title: { ka: "პროფესიონალიზმი და პასუხისმგებლობა", en: "Professionalism and Responsibility" },
        prof_desc: { ka: "ჩვენ ვართ პროფესიონალ ბუღალტერთა გუნდი, რომელიც გთავაზობთ დისტანციურ საბუღალტრო, საგადასახადო და ფინანსურ მომსახურებას... (მოკლედ, სრული ტექსტი)", en: "We are a team of professional accountants offering remote accounting, tax, and financial services... (Briefly, full text)" },
        comfort_title: { ka: "დისტანციური კომფორტი და უსაფრთხოება", en: "Remote Comfort and Security" },
        comfort_desc: { ka: "ჩვენი დისტანციური მომსახურება გაძლევთ მოქნილობასა და კომფორტს — ყველა პროცესი ხორციელდება ონლაინ, უსაფრთხოდ და სწრაფად... (მოკლედ, სრული ტექსტი)", en: "Our remote service offers you flexibility and comfort—all processes are conducted online, securely and quickly... (Briefly, full text)" },
        mission_statement_bold: { ka: "დავეხმაროთ კომპანიებს ფინანსურ სტაბილურობასა და განვითარებაში, უზრუნველვყოთ სიზუსტე, სანდოობა და ეფექტურობა ყველა მომსახურებაში. ჩვენ გვჯერა, რომ სანდო ბუღალტერი არის პარტნიორი, რომელიც ხედავს მთელ სურათს და გეხმარებათ სწორი სტრატეგიული ნაბიჯების გადადგმაში.", en: "To help companies achieve financial stability and growth by ensuring accuracy, reliability, and efficiency in all services. We believe a trustworthy partner sees the whole picture and helps you take the right strategic steps." },
        promise_title: { ka: "ჩვენი დაპირება", en: "Our Promise" },
        promise_1: { ka: "ზუსტი აღრიცხვა და დროული დეკლარაციები", en: "Accurate record-keeping and timely declarations" },
        promise_2: { ka: "რისკების მინიმიზაცია და კანონმდებლობასთან შესაბამისობა", en: "Risk minimization and legal compliance" },
        promise_3: { ka: "ინდივიდუალური საგადასახადო კონსულტაცია", en: "Individual tax consultation" },
        promise_4: { ka: "ფინანსური სიმშვიდე და გამჭვირვალობა", en: "Financial peace and transparency" },

        // --- FAQ გვერდი ---
        faq_hero_title: { ka: "ხშირად დასმული კითხვები", en: "Frequently Asked Questions" },
        faq_hero_subtitle: { ka: "იპოვე პასუხები ყველაზე გავრცელებულ შეკითხვებზე.", en: "Find answers to the most common questions." },
        faq_q1: { ka: "1. როგორ უნდა დავიწყო თანამშრომლობა თქვენთან?", en: "1. How do I start working with you?" },
        faq_a1: { ka: "პასუხი: საკმარისია დაგვიკავშირდეთ ტელეფონით ან ელფოსტით, მოგვწეროთ თქვენი ბიზნესის ტიპი და საჭიროებები. ჩვენ დაგეხმარებით პაკეტის შერჩევაში და პირველივე დღესვე დავიწყებთ საჭირო დოკუმენტაციის მომზადებას.", en: "Answer: Simply contact us by phone or email, state your business type and needs. We will help you choose a package and start preparing the necessary documents immediately." },
        faq_q2: { ka: "2. რა ღირს თქვენი მომსახურება?", en: "2. What is the cost of your services?" },
        faq_a2: { ka: "პასუხი: ფასი დამოკიდებულია კომპანიის ტიპზე, ბრუნვაზე და სამუშაოს მოცულობაზე. გვაქვს სამი სტანდარტული პაკეტი – Basic, Standard და Premium, თუმცა შეგვიძლია შემოგთავაზოთ ინდივიდუალური შეთავაზებაც.", en: "Answer: The price depends on the company type, turnover, and volume of work. We have three standard packages – Basic, Standard, and Premium, but we can also offer an individual quote." },
        faq_q3: { ka: "3. მხოლოდ საქართველოში რეგისტრირებულ კომპანიებს ემსახურებით?", en: "3. Do you only serve companies registered in Georgia?" },
        faq_a3: { ka: "პასუხი: არა. ჩვენ ვთანამშრომლობთ როგორც საქართველოში რეგისტრირებულ კომპანიებთან, ისე უცხოელ ინდივიდუალურ მეწარმეებთან და მცირე ბიზნესებთან, რომლებიც საქართველოში საქმიანობენ ან გეგმავენ საქმიანობის დაწყებას.", en: "Answer: No. We work with both companies registered in Georgia and foreign individual entrepreneurs and small businesses operating or planning to start operations in Georgia." },
        faq_q4: { ka: "4. შემიძლია მხოლოდ ერთი კონკრეტული სერვისის მიღება, მაგალითად დეკლარაციების შევსება?", en: "4. Can I only get one specific service, like filling out declarations?" },
        faq_a4: { ka: "პასუხი: დიახ, შეგიძლიათ აირჩიოთ როგორც სრული ბუღალტრული მომსახურება, ასევე ცალკეული სერვისი — მაგალითად დეკლარაციების მომზადება, ფინანსური ანგარიშგება ან კონსულტაცია.", en: "Answer: Yes, you can choose full accounting services or specific services, such as preparing declarations, financial reporting, or consultation." },
        faq_q5: { ka: "5. როგორ ხდება დოკუმენტების გადაცემა?", en: "5. How are documents transferred?" },
        faq_a5: { ka: "პასუხი: დოკუმენტაციის გაცვლა სრულად შესაძლებელია დისტანციურად — ელფოსტით ან თქვენთვის მოსახერხებელი პლატფორმით (Google Drive, Dropbox და ა.შ.). სურვილის შემთხვევაში შეგვიძლია შევთავაზოთ ფიზიკური მიწოდებაც.", en: "Answer: Document exchange can be done completely remotely—via email or a platform convenient for you (Google Drive, Dropbox, etc.). We can also offer physical delivery upon request." },
        faq_q6: { ka: "6. გაქვთ თუ არა ხელშეკრულება?", en: "6. Do you have a contract?" },
        faq_a6: { ka: "პასუხი: დიახ, ყველა მომსახურება ხორციელდება ხელშეკრულების საფუძველზე, სადაც ზუსტად არის გაწერილი ვალდებულებები, პირობები და ფასი, რაც უზრუნველყოფს თქვენს სამართლებრივ დაცვას.", en: "Answer: Yes, all services are performed under a contract clearly outlining responsibilities, terms, and pricing, which ensures your legal protection." },
        faq_q7: { ka: "7. რა ხდება თუ შემოსავლების სამსახურმა შემოწმება წამომიწყო?", en: "7. What happens if the Revenue Service starts an audit?" },
        faq_a7: { ka: "პასუხი: ჩვენ სრულად გეხმარებით პროცესში – ვამზადებთ ყველა საჭირო დოკუმენტს, ვაწვდით ინფორმაციას შემოსავლების სამსახურს და გთავაზობთ სრულ კონსულტაციას შემოწმების დასრულებამდე.", en: "Answer: We fully assist you throughout the process—preparing all necessary documents, providing information to the Revenue Service, and offering complete consultation until the audit is concluded." },
        faq_q8: { ka: "8. ვიღებ თუ არა ფინანსურ ანგარიშგებას და ანგარიშებს ყოველთვიურად?", en: "8. Do I receive financial reporting and reports monthly?" },
        faq_a8: { ka: "პასუხი: დიახ, ყოველ თვე მიიღებთ შემაჯამებელ ანგარიშს თქვენი ბიზნესის მდგომარეობის შესახებ. სურვილის შემთხვევაში შეგვიძლია მოვამზადოთ ინდივიდუალური ფინანსური ანალიტიკაც.", en: "Answer: Yes, you will receive a summary report on your business status every month. We can also prepare individual financial analytics upon request." },
        faq_q9: { ka: "9. შემიძლია მომსახურების შეჩერება ან შეცვლა?", en: "9. Can I pause or change the service?" },
        faq_a9: { ka: "პასუხი: რა თქმა უნდა. ნებისმიერ დროს შეგიძლიათ შეცვალოთ პაკეტი ან შეწყვიტოთ მომსახურება 15 დღით ადრე გაფრთხილების საფუძველზე. ჩვენი მიზანია გქონდეთ სრული მოქნილობა.", en: "Answer: Absolutely. You can change your package or terminate the service at any time with 15 days' notice. Our goal is to give you complete flexibility." },
        faq_q10: { ka: "10. როგორ დავრწმუნდე, რომ ჩემი მონაცემები უსაფრთხოდ ინახება?", en: "10. How do I ensure my data is kept safe?" },
        faq_a10: { ka: "პასუხი: ჩვენ ვიყენებთ დაცულ პლატფორმებს და ყველა დოკუმენტი ინახება დაშიფრულად. თქვენი ბიზნესის მონაცემები სრულად კონფიდენციალურია და არასდროს გადაეცემა მესამე პირს.", en: "Answer: We use secured platforms, and all documents are stored encrypted. Your business data is strictly confidential and is never passed to third parties." }, 

        contact_main_title: { ka: "დაგვიკავშირდით", en: "Contact Us" },
        contact_main_subtitle: { ka: "გვსურს გავიგოთ თქვენი საჭიროებების შესახებ. შეავსეთ ფორმა ან გამოიყენეთ ქვემოთ მოცემული საკონტაქტო ინფორმაცია.", en: "We want to hear about your needs. Fill out the form or use the contact information provided below." },
        contact_details_title: { ka: "კონტაქტის დეტალები", en: "Contact Details" },
        contact_phone: { ka: "ტელეფონი:", en: "Phone:" },
        contact_email: { ka: "ელ. ფოსტა:", en: "Email:" },
        contact_message_apps: { ka: "შეტყობინებები:", en: "Messaging Apps:" },
        contact_address: { ka: "მისამართი:", en: "Address:" },
        contact_hours: { ka: "სამუშაო საათები:", en: "Working Hours:" },
        contact_form_title: { ka: "გამოგვიგზავნეთ შეტყობინება", en: "Send Us a Message" },
        form_name: { ka: "სახელი:", en: "Name:" },
        form_email: { ka: "ელ. ფოსტა:", en: "Email:" },
        form_phone: { ka: "ტელეფონი (სურვილისამებრ):", en: "Phone (Optional):" },
        form_message: { ka: "შეტყობინება:", en: "Message:" },
        form_send_button: { ka: "გაგზავნა", en: "Send" } 
        
        
    };
// ... თქვენი არსებული translations ობიექტი app.js-ში ...



// ... setLanguage ფუნქცია და Event Listener ...
    // ---------------------------------------------
    // 3. ენის გადამრთველი ლოგიკა
    // ---------------------------------------------
    let currentLang = localStorage.getItem('siteLang') || 'ka';

    const setLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('siteLang', lang);

        // დროშის შეცვლა
        if (lang === 'ka') {
            langFlag.src = "https://flagcdn.com/w20/ge.png";
            langFlag.alt = "Georgian Flag";
        } else {
            langFlag.src = "https://flagcdn.com/w20/gb.png"; 
            langFlag.alt = "English Flag";
        }

        // ტექსტების თარგმნა data-translate ატრიბუტების მიხედვით
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[key] && translations[key][lang]) {
                // Input-ების placeholder-ისთვის
                if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                    element.setAttribute('placeholder', translations[key][lang]);
                } else {
                    element.textContent = translations[key][lang];
                }
            }
        });
    };

    // ღილაკის Event Listener 
    langBtn.addEventListener('click', () => {
        const newLang = currentLang === 'ka' ? 'en' : 'ka';
        setLanguage(newLang);
    });

    // საიტის ჩატვირთვისას მიმდინარე ენის დაყენება
    setLanguage(currentLang);
}); 


 document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const answer = item.querySelector('.faq-answer');
            const isActive = answer.style.maxHeight;

            // დახურეთ ყველა სხვა პასუხი
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                const otherAnswer = otherItem.querySelector('.faq-answer');
                if (otherAnswer) {
                    otherAnswer.style.maxHeight = null;
                    otherItem.querySelector('.faq-question').classList.remove('active');
                }
            });
            
            // თუ აქტიური არ იყო, გახსენით მიმდინარე
            if (!isActive) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                btn.classList.add('active');
            }
        });
    });



document.addEventListener('DOMContentLoaded', function() {
    
    // ---------------------------------------------
    // 1. საკონტაქტო ფორმის მართვა (Formspree AJAX)
    // ---------------------------------------------
    const contactForm = document.getElementById('contactForm'); // ვიყენებთ ახალ ID-ს
    const submitButton = document.querySelector('.submit-btn');

    if (contactForm && submitButton) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // ვაჩერებთ ბრაუზერის ნაგულისხმევ გაგზავნას
            
            // ველების ვალიდაცია (აუცილებელია Formspree-ის გამოყენებისას)
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('გთხოვთ, შეავსოთ ყველა აუცილებელი ველი.');
                return;
            }

            // ღილაკის სტატუსის განახლება
            submitButton.textContent = 'მიმდინარეობს გაგზავნა...';
            submitButton.disabled = true;

            const formData = new FormData(contactForm);
            
            // მონაცემების გაგზავნა Formspree-ს მისამართზე (აღებულია HTML-ის action-დან)
            fetch(contactForm.action, { 
                method: 'POST',
                body: formData, 
                headers: {
                    'Accept': 'application/json' // Formspree-სთვის საჭირო Header
                }
            })
            .then(response => {
                if (response.ok) {
                    alert('✅ თქვენი შეტყობინება წარმატებით გაიგზავნა!');
                    contactForm.reset(); // ფორმის გასუფთავება
                } else {
                    alert('❌ შეცდომა გაგზავნისას. გთხოვთ, სცადოთ მოგვიანებით.');
                    // დეტალური შეცდომა კონსოლში
                    response.json().then(data => console.error('Formspree Error:', data));
                }
            })
            .catch((error) => {
                console.error('ქსელის შეცდომა:', error);
                alert('❌ ქსელის შეცდომა. შეამოწმეთ თქვენი ინტერნეტი.');
            })
            .finally(() => {
                // ღილაკის აღდგენა
                submitButton.textContent = 'გაგზავნა';
                submitButton.disabled = false;
            });
        });
    }


    // ---------------------------------------------
    // 2. ბურგერ მენიუს მართვა (Burger Menu / Header Navigation)
    // ---------------------------------------------
    const burgerBtn = document.querySelector('.burger-menu-btn');
    const mainMenu = document.getElementById('main-menu');
    const overlay = document.querySelector('.overlay');

    if (burgerBtn && mainMenu && overlay) {
        burgerBtn.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true' || false;
            this.setAttribute('aria-expanded', !isExpanded);
            mainMenu.classList.toggle('is-open'); 
            overlay.classList.toggle('is-visible'); 
        });

        overlay.addEventListener('click', function() {
            if (mainMenu.classList.contains('is-open')) {
                burgerBtn.click(); 
            }
        });
    }
    
    // ---------------------------------------------
    // 3. ენის გადამრთველი (Language Switch)
    // ---------------------------------------------
    const langBtn = document.getElementById('lang-btn');
    const langFlag = document.getElementById('lang-flag');
    const languages = [{ code: 'ka', flag: 'ge.png' }, { code: 'en', flag: 'us.png' }]; 

    if (langBtn && langFlag) {
        langBtn.addEventListener('click', function() {
            let currentCode = langFlag.src.includes('ge.png') ? 'ka' : 'en';
            let nextLang = currentCode === 'ka' ? languages[1] : languages[0];

            langFlag.src = `https://flagcdn.com/w20/${nextLang.flag.substring(0,2)}.png`;
            console.log(`ენის შეცვლა: ${currentCode} -> ${nextLang.code}`);
        });
    }

}); 







// document.addEventListener('DOMContentLoaded', () => {
//   const burgerBtn = document.querySelector('.burger-menu-btn');
//   const mainMenu = document.querySelector('.main-menu');
//   const langBtn = document.getElementById('lang-btn');
//   const langFlag = document.getElementById('lang-flag');

//   // Burger menu toggle
//   burgerBtn.addEventListener('click', () => {
//     mainMenu.classList.toggle('active');
//     burgerBtn.classList.toggle('is-active');
//   });

//   // Language switch
//   let currentLang = 'ge'; // default Georgian
//   langBtn.addEventListener('click', () => {
//     if (currentLang === 'ge') {
//       langFlag.src = 'https://flagcdn.com/w20/gb.png';
//       currentLang = 'en';
//     } else {
//       langFlag.src = 'https://flagcdn.com/w20/ge.png';
//       currentLang = 'ge';
//     }
//   });
// });
document.addEventListener('scroll', () => {
  const elements = document.querySelectorAll('.reveal');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});


window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / height) * 100;
  document.getElementById('scroll-progress').style.width = progress + '%';
});


const heroTitle = document.querySelector('.hero-section h1');
document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 25;
  const y = (window.innerHeight / 2 - e.pageY) / 25;
  heroTitle.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});
