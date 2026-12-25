(function () {
  const cfg = window.VYZENTRA || {};
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".menu-btn");
  const drawer = document.querySelector(".mobile-drawer");
  const year = document.getElementById("year");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (year) year.textContent = String(new Date().getFullYear());

  const products = [
    {
      id: "preschool",
      kind: "Pre-school ERP",
      brand: "Sunshine Kids",
      place: "Hyderabad",
      logo: "assets/creatives/preschool/logo.png",
      blurb: "Admissions, fees, receipts and parent reminders for a preschool campus.",
      features: ["New admissions and class rosters", "Monthly fee check and WhatsApp reminders", "Campus finances, van fees and day care"],
      screens: [
        { label: "Dashboard", desk: "assets/creatives/preschool/desk-home.png", phone: "assets/creatives/preschool/phone-dashboard.png", copy: "See collections, pending dues and class strength as soon as the campus opens." },
        { label: "Fees", desk: "assets/creatives/preschool/desk-fees.png", phone: "assets/creatives/preschool/phone-fees.png", copy: "Settle van, day care and monthly fees, then send a reminder with the amount filled in." },
        { label: "Students", desk: "assets/creatives/preschool/desk-students.png", phone: "assets/creatives/preschool/phone-dashboard.png", copy: "Search a child, open the parent record and see who still has a balance." },
        { label: "Finances", desk: "assets/creatives/preschool/desk-finances.png", phone: "assets/creatives/preschool/phone-fees.png", copy: "Track billed, collected, pending and expenses for the academic year." }
      ]
    },
    {
      id: "school",
      kind: "School ERP",
      brand: "Horizon Public School",
      place: "Nursery to Class 10",
      logo: "assets/creatives/school/logo.jpg",
      blurb: "Office, classroom, fees, attendance, marks and WhatsApp follow-up in one school app.",
      features: ["Student records and class lists", "Fee collection and receipts", "Attendance, marks and parent messages"],
      screens: [
        { label: "Home", desk: "assets/creatives/school/phone-home.png", phone: "assets/creatives/school/phone-home.png", copy: "The principal sees students, fees due and attendance from the first screen." },
        { label: "Students", desk: "assets/creatives/school/phone-students.png", phone: "assets/creatives/school/phone-students.png", copy: "Open a class, find a child and keep the office record in one place." },
        { label: "Fees", desk: "assets/creatives/school/phone-fees.png", phone: "assets/creatives/school/phone-fees.png", copy: "Take a fee, message the parent, or move to the next due without leaving the list." },
        { label: "Attendance", desk: "assets/creatives/school/phone-attendance.png", phone: "assets/creatives/school/phone-attendance.png", copy: "Mark the class present and keep the day ready for the office." }
      ]
    },
    {
      id: "academy",
      kind: "Academy ERP",
      brand: "Northstar Academy",
      place: "Courses and batches",
      logo: "assets/creatives/academy/logo.png",
      blurb: "Courses, batches, dues, attendance and family follow-ups for coaching and activity centres.",
      features: ["Admissions and student profiles", "Fee dues and reminders", "Attendance and course reports"],
      screens: [
        { label: "Dashboard", desk: "assets/creatives/academy/phone-home.png", phone: "assets/creatives/academy/phone-home.png", copy: "See students, outstanding fees and what still needs attention today." },
        { label: "Students", desk: "assets/creatives/academy/phone-students.png", phone: "assets/creatives/academy/phone-students.png", copy: "Open a learner, the parent and the courses they joined." },
        { label: "Fees", desk: "assets/creatives/academy/phone-fees.png", phone: "assets/creatives/academy/phone-fees.png", copy: "Collect a due, or remind the family, from the same list." },
        { label: "Attendance", desk: "assets/creatives/academy/phone-attendance.png", phone: "assets/creatives/academy/phone-attendance.png", copy: "Mark the batch and keep the month ready for follow-up." }
      ]
    },
    {
      id: "cafe",
      kind: "Café / Restaurant POS",
      brand: "Harbour Café",
      place: "Counter",
      logo: "assets/creatives/cafe/logo.png",
      blurb: "The order, the bill and the close of day, on the counter phone and the desk.",
      features: ["Menu, tokens and dine-in bills", "Cash, UPI and card close", "Today’s sales and best sellers"],
      screens: [
        { label: "POS", desk: "assets/creatives/cafe/desk-pos.png", phone: "assets/creatives/cafe/phone-pos.png", copy: "Tap the menu, hold the table bill and take payment at the counter." },
        { label: "Today", desk: "assets/creatives/cafe/desk-today.png", phone: "assets/creatives/cafe/phone-today.png", copy: "See sales, payment split and the dishes that moved today." },
        { label: "Bills", desk: "assets/creatives/cafe/desk-bills.png", phone: "assets/creatives/cafe/phone-pos.png", copy: "Open, paid and void bills stay on the counter for the day." },
        { label: "Menu", desk: "assets/creatives/cafe/desk-menu.png", phone: "assets/creatives/cafe/phone-pos.png", copy: "Change a price or hide an item without waiting for a reprint." }
      ]
    },
    {
      id: "salon",
      kind: "Salon POS",
      brand: "Salon Desk",
      place: "Salon floor",
      logo: "assets/creatives/salon/logo.png",
      blurb: "The chair, the guest, the bill and the staff, with WhatsApp after payment.",
      features: ["Appointments and guest history", "Service billing and packages", "Daily sales and staff reports"],
      screens: [
        { label: "Overview", desk: "assets/creatives/salon/desk-home.png", phone: "assets/creatives/salon/phone-home.png", copy: "See the day’s chairs, sales and the next guest from one desk." },
        { label: "Billing", desk: "assets/creatives/salon/desk-billing.png", phone: "assets/creatives/salon/phone-billing.png", copy: "Tap a service, assign the stylist and save the bill." },
        { label: "Appointments", desk: "assets/creatives/salon/desk-appointments.png", phone: "assets/creatives/salon/phone-appointments.png", copy: "Book the day, mark arrival and keep every guest informed." },
        { label: "Reports", desk: "assets/creatives/salon/phone-reports.png", phone: "assets/creatives/salon/phone-reports.png", copy: "Review sales, bills and payment modes after the floor closes." }
      ]
    },
    {
      id: "invoicing",
      kind: "Invoicing software",
      brand: "Northline Signs",
      place: "Print · Sign · Display",
      logo: "assets/creatives/invoicing/logo.png",
      blurb: "Estimates, jobs, invoices and the balance still owed for a shop or workshop.",
      features: ["Estimates that become orders", "GST and non-GST invoices", "Receivables, cash and bank"],
      screens: [
        { label: "Home", desk: "assets/creatives/invoicing/desk-home.png", phone: "assets/creatives/invoicing/phone-home.png", copy: "See money due, cash, bank and the jobs that need attention today." },
        { label: "Orders", desk: "assets/creatives/invoicing/desk-orders.png", phone: "assets/creatives/invoicing/phone-home.png", copy: "Follow each job from confirmed through printing, making and installation." },
        { label: "Invoices", desk: "assets/creatives/invoicing/desk-invoices.png", phone: "assets/creatives/invoicing/phone-invoices.png", copy: "Raise a tax invoice or a bill without GST, then track what is still due." },
        { label: "Estimates", desk: "assets/creatives/invoicing/desk-estimates.png", phone: "assets/creatives/invoicing/phone-invoices.png", copy: "Send an estimate, then turn the accepted work into an order." }
      ]
    }
  ];

  const waText = encodeURIComponent("Hello Vyzentra, I would like to know more about your software.");
  const waHref = "https://wa.me/" + cfg.whatsapp + "?text=" + waText;
  const mailHref = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(cfg.email) + "&su=" + encodeURIComponent("Vyzentra enquiry");

  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.setAttribute("href", waHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-gmail]").forEach((el) => {
    el.setAttribute("href", mailHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-gmail-text]").forEach((el) => {
    el.setAttribute("href", "mailto:" + cfg.email);
  });
  document.querySelectorAll("[data-facebook]").forEach((el) => {
    el.setAttribute("href", cfg.facebook);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-instagram]").forEach((el) => {
    el.setAttribute("href", cfg.instagram);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.setAttribute("href", "tel:" + cfg.phoneTel);
  });

  const scrollToHash = () => {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };
  window.addEventListener("load", scrollToHash);
  window.addEventListener("hashchange", scrollToHash);

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function bindTilt(stage, device) {
    if (!stage || !device || reduceMotion) return;
    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      device.style.transform = "rotateY(" + (x * 16) + "deg) rotateX(" + (-y * 12) + "deg)";
    });
    stage.addEventListener("pointerleave", () => {
      device.style.transform = "rotateY(-8deg) rotateX(4deg)";
    });
    device.style.transform = "rotateY(-8deg) rotateX(4deg)";
  }

  bindTilt(document.getElementById("hero-stage"), document.getElementById("hero-device"));
  bindTilt(document.getElementById("showcase-stage"), document.getElementById("showcase-device"));

  const heroDesk = document.getElementById("hero-desk");
  const heroPhone = document.getElementById("hero-phone");
  const heroChip = document.getElementById("hero-chip");
  const heroDots = document.getElementById("hero-dots");
  let heroIndex = 0;
  let heroTimer = 0;

  function paintHero(index) {
    const product = products[index];
    const screen = product.screens[0];
    heroIndex = index;
    if (heroDesk) {
      heroDesk.src = screen.desk;
      heroDesk.alt = product.brand + " on a laptop";
    }
    if (heroPhone) {
      heroPhone.src = screen.phone;
      heroPhone.alt = product.brand + " on a phone";
    }
    if (heroChip) heroChip.innerHTML = "<b>" + product.brand + "</b>" + product.kind + " · " + product.place;
    if (heroDots) {
      heroDots.querySelectorAll("button").forEach((btn, i) => btn.classList.toggle("is-active", i === index));
    }
  }

  if (heroDots) {
    products.forEach((product, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", product.brand);
      btn.addEventListener("click", () => {
        paintHero(index);
        startHero();
      });
      heroDots.appendChild(btn);
    });
  }

  function startHero() {
    if (reduceMotion) return;
    window.clearInterval(heroTimer);
    heroTimer = window.setInterval(() => paintHero((heroIndex + 1) % products.length), 4200);
  }
  paintHero(0);
  startHero();
  const heroStage = document.getElementById("hero-stage");
  if (heroStage) {
    heroStage.addEventListener("pointerenter", () => window.clearInterval(heroTimer));
    heroStage.addEventListener("pointerleave", startHero);
  }

  const tabs = document.getElementById("product-tabs");
  const pills = document.getElementById("screen-pills");
  const featureList = document.getElementById("feature-list");
  let activeProduct = 0;
  let activeScreen = 0;

  function paintShowcase() {
    const product = products[activeProduct];
    const screen = product.screens[activeScreen];
    document.getElementById("showcase-logo").src = product.logo;
    document.getElementById("showcase-logo").alt = product.brand;
    document.getElementById("showcase-kicker").textContent = product.kind;
    document.getElementById("showcase-title").textContent = product.brand;
    document.getElementById("showcase-copy").textContent = screen.copy;
    document.getElementById("showcase-desk").src = screen.desk;
    document.getElementById("showcase-desk").alt = product.brand + " " + screen.label;
    document.getElementById("showcase-phone").src = screen.phone;
    document.getElementById("showcase-phone").alt = product.brand + " " + screen.label + " on a phone";
    if (featureList) {
      featureList.innerHTML = product.features.map((item) => "<li>" + item + "</li>").join("");
    }
    if (tabs) {
      tabs.querySelectorAll("button").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === activeProduct);
        btn.setAttribute("aria-selected", String(i === activeProduct));
      });
    }
    if (pills) {
      pills.innerHTML = "";
      product.screens.forEach((item, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "screen-pill" + (i === activeScreen ? " is-active" : "");
        btn.textContent = item.label;
        btn.addEventListener("click", () => {
          activeScreen = i;
          paintShowcase();
        });
        pills.appendChild(btn);
      });
    }
  }

  if (tabs) {
    products.forEach((product, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "product-tab";
      btn.setAttribute("role", "tab");
      btn.innerHTML = "<span>" + product.kind + "</span><strong>" + product.brand + "</strong>";
      btn.addEventListener("click", () => {
        activeProduct = index;
        activeScreen = 0;
        paintShowcase();
      });
      tabs.appendChild(btn);
    });
  }
  paintShowcase();

  const testimonials = [
    {
      product: "preschool",
      kind: "Pre-school ERP",
      brand: "Sunshine Kids",
      name: "Lakshmi Narayanan",
      role: "Campus administrator",
      city: "Hyderabad",
      quote: "Fee day used to mean three notebooks and a parent standing at the gate. Now I open Sunshine Kids, see who is pending, and the WhatsApp reminder goes out with the amount already filled. Parents trust the receipt."
    },
    {
      product: "school",
      kind: "School ERP",
      brand: "Horizon Public School",
      name: "Rajeshwari Menon",
      role: "Principal",
      city: "Kochi",
      quote: "Attendance, fees and marks used to live in different registers. Horizon Public School now has one screen for the office. I can check a class before assembly and message a parent without waiting for the clerk."
    },
    {
      product: "academy",
      kind: "Academy ERP",
      brand: "Northstar Academy",
      name: "Arjun Deshpande",
      role: "Founder",
      city: "Pune",
      quote: "Admissions and fee follow-up were slipping between batches. Northstar Academy keeps the student list, dues and reminders in one place. I run the academy from my phone between classes."
    },
    {
      product: "cafe",
      kind: "Café / Restaurant POS",
      brand: "Harbour Café",
      name: "Farhan Qureshi",
      role: "Owner",
      city: "Bengaluru",
      quote: "The lunch rush used to slow the counter. Harbour Café POS takes the order, prints the bill and shows today’s sales without a second book. My staff learned it in one afternoon."
    },
    {
      product: "salon",
      kind: "Salon POS",
      brand: "Salon Desk",
      name: "Meera Iyer",
      role: "Salon owner",
      city: "Chennai",
      quote: "Appointments, billing and the customer WhatsApp used to sit in three apps. Salon Desk keeps the day on one screen. A client can book, sit, pay, and leave with the bill on their phone."
    },
    {
      product: "invoicing",
      kind: "Invoicing software",
      brand: "Northline Signs",
      name: "Suresh Patel",
      role: "Partner",
      city: "Ahmedabad",
      quote: "Estimates and invoices for signage jobs were handwritten and easy to lose. Northline Signs now carries our stamp, GST and the job note. Clients pay faster because the bill looks like our shop."
    }
  ];

  const filters = document.getElementById("testimonial-filters");
  const grid = document.getElementById("testimonial-grid");
  let activeTestimonial = "all";

  function paintTestimonials() {
    if (!grid) return;
    grid.innerHTML = "";
    testimonials.forEach((item) => {
      if (activeTestimonial !== "all" && item.product !== activeTestimonial) return;
      const article = document.createElement("article");
      article.className = "testimonial-card reveal in";
      article.innerHTML = "<span class=\"tag\">" + item.kind + " · " + item.brand + "</span>"
        + "<blockquote>“" + item.quote + "”</blockquote>"
        + "<div class=\"testimonial-person\"><div class=\"testimonial-avatar\" aria-hidden=\"true\">" + item.name.split(" ").map((part) => part[0]).join("").slice(0, 2) + "</div>"
        + "<div><strong>" + item.name + "</strong><span>" + item.role + " · " + item.city + "</span></div></div>";
      grid.appendChild(article);
    });
    grid.querySelectorAll(".testimonial-card").forEach((card) => {
      if (reduceMotion) return;
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = "rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
    if (filters) {
      filters.querySelectorAll(".testimonial-filter").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.filter === activeTestimonial);
      });
    }
  }

  if (filters) {
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "testimonial-filter is-active";
    allBtn.dataset.filter = "all";
    allBtn.textContent = "All products";
    allBtn.addEventListener("click", () => {
      activeTestimonial = "all";
      paintTestimonials();
    });
    filters.appendChild(allBtn);
    products.forEach((product) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "testimonial-filter";
      btn.dataset.filter = product.id;
      btn.textContent = product.brand;
      btn.addEventListener("click", () => {
        activeTestimonial = product.id;
        paintTestimonials();
      });
      filters.appendChild(btn);
    });
  }
  paintTestimonials();

  const cards = document.getElementById("work-cards");
  if (cards) {
    products.forEach((product) => {
      const article = document.createElement("article");
      article.className = "tilt-card reveal";
      article.innerHTML = "<img src=\"" + product.screens[0].desk + "\" alt=\"" + product.brand + " " + product.kind + "\"><div class=\"pad\"><span class=\"tag\">" + product.kind + "</span><h3>" + product.brand + "</h3><p>" + product.blurb + "</p></div>";
      article.addEventListener("click", () => {
        activeProduct = products.indexOf(product);
        activeScreen = 0;
        paintShowcase();
        document.getElementById("products").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      });
      cards.appendChild(article);
    });
  }

  document.querySelectorAll(".tilt-card").forEach((card) => {
    if (reduceMotion) return;
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = "rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg) translateY(-4px)";
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    reveals.forEach((el) => io.observe(el));
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) el.classList.add("in");
    });
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  const form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const business = String(data.get("business") || "").trim();
      const interest = String(data.get("interest") || "").trim();
      const message = String(data.get("message") || "").trim();
      const channel = event.submitter && event.submitter.dataset.channel;
      const body = "Hello Vyzentra,\n\nName: " + name + "\nBusiness: " + business + "\nInterest: " + interest + "\n\n" + message;
      if (channel === "gmail") {
        const url = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(cfg.email)
          + "&su=" + encodeURIComponent("Vyzentra enquiry: " + interest)
          + "&body=" + encodeURIComponent(body);
        window.open(url, "_blank", "noopener");
      } else {
        window.open("https://wa.me/" + cfg.whatsapp + "?text=" + encodeURIComponent(body), "_blank", "noopener");
      }
    });
  }
})();
