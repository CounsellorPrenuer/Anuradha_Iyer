const plansData = {
  school89: {
    standard: {
      name: "Discover",
      price: "₹ 5,500",
      features: [
        "Psychometric assessment to measure your interests",
        "1 career counselling session with Mentoria's expert career coaches",
        "Lifetime access to Knowledge Gateway",
        "Invites to live webinars by industry experts",
        { text: "Customised reports after each session with education pathways", excluded: true },
        { text: "Guidance on studying abroad", excluded: true },
        { text: "CV building during internships/graduation", excluded: true }
      ]
    },
    premium: {
      name: "Discover Plus+",
      price: "₹ 15,000",
      features: [
        "Psychometric assessments to measure your interests, personality and abilities",
        "8 career counselling sessions (1 every year) with Mentoria's expert career coaches until graduation",
        "Lifetime access to Knowledge Gateway",
        "Invites to live webinars by industry experts",
        "Customised reports after each session with education pathways",
        "Guidance on studying abroad",
        "CV building during internships/graduation"
      ]
    }
  },
  school1012: {
    standard: {
      name: "Achieve Online",
      price: "₹ 5,999",
      features: [
        "Psychometric assessment to measure your interests, personality and abilities",
        "1 career counselling session",
        "Lifetime access to Knowledge Gateway",
        "Pre-recorded webinars by industry experts",
        { text: "Customised reports after each session with education pathways", excluded: true },
        { text: "Guidance on studying abroad", excluded: true },
        { text: "CV reviews during internships/graduation", excluded: true }
      ]
    },
    premium: {
      name: "Achieve Plus+",
      price: "₹ 10,599",
      features: [
        "Psychometric assessment to measure your interests, personality and abilities",
        "4 career counselling sessions",
        "Lifetime access to Knowledge Gateway",
        "Attend live webinars by industry experts",
        "Customised reports after each session with education pathways",
        "Guidance on studying abroad",
        "CV reviews during internships/graduation"
      ]
    }
  },
  college: {
    standard: {
      name: "Ascend Online",
      price: "₹ 6,499",
      features: [
        "Psychometric assessment to measure your interests, personality and abilities",
        "1 career counselling session",
        "Lifetime access to Knowledge Gateway",
        "Pre-recorded webinars by industry experts",
        { text: "Customised reports after each session with information on certificate/online courses", excluded: true },
        { text: "Guidance on studying abroad", excluded: true },
        { text: "CV reviews for job application", excluded: true }
      ]
    },
    premium: {
      name: "Ascend Plus+",
      price: "₹ 10,599",
      features: [
        "Psychometric assessment to measure your interests, personality and abilities",
        "3 career counselling sessions",
        "Lifetime access to Knowledge Gateway",
        "Attend live webinars by industry experts",
        "Customised reports after each session with information on certificate/online courses",
        "Guidance on studying abroad",
        "CV reviews for job application"
      ]
    }
  },
  working: {
    standard: {
      name: "Ascend Online",
      price: "₹ 6,499",
      features: [
        "Psychometric assessment to measure your interests, personality and abilities",
        "1 career counselling session",
        "Lifetime access to Knowledge Gateway",
        "Pre-recorded webinars by industry experts",
        { text: "Customised reports after each session with information on certificate/online courses", excluded: true },
        { text: "Guidance on studying abroad", excluded: true },
        { text: "CV reviews for job application", excluded: true }
      ]
    },
    premium: {
      name: "Ascend Plus+",
      price: "₹ 10,599",
      features: [
        "Psychometric assessment to measure your interests, personality and abilities",
        "3 career counselling sessions",
        "Lifetime access to Knowledge Gateway",
        "Attend live webinars by industry experts",
        "Customised reports after each session with information on certificate/online courses",
        "Guidance on studying abroad",
        "CV reviews for job application"
      ]
    }
  }
};

const customServices = [
  { icon: "CV", title: "CV Building", amount: "₹2000", desc: "Build a powerful CV that creates a strong first impression for interviews." },
  { icon: "in", title: "LinkedIn Profile Building", amount: "₹2000", desc: "Upgrade your LinkedIn presence to improve recruiter visibility and credibility." },
  { icon: "CV+", title: "LinkedIn Profile + CV Building", amount: "₹3500", desc: "A combined profile package for stronger positioning across platforms." },
  { icon: "JA", title: "Job Application Strategy", amount: "₹4000", desc: "Get a structured, targeted strategy to apply better and faster." },
  { icon: "CR", title: "Career Report", amount: "₹2500", desc: "Detailed analysis of interests, personality, and abilities for clarity." },
  { icon: "CC", title: "Career Report + Career Counselling", amount: "₹4000", desc: "A complete report plus a focused action session with a mentor." },
  { icon: "KG", title: "Knowledge Gateway + Career Helpline Access", amount: "₹250/month", desc: "Direct access to guidance resources and expert support on demand." },
  { icon: "1:1", title: "One-to-One Session with a Career Expert", amount: "₹3500 / 1 hour", desc: "Solve your current career challenge in a personalised live session." },
  { icon: "OA", title: "Overseas Admission Planner", amount: "₹3000", desc: "Planner with top college options in India or one country abroad." },
  { icon: "SOP", title: "Overseas Admission: SOP Brainstorm", amount: "₹3000 / 1 hour", desc: "Shape a compelling SOP through expert brainstorming." },
  { icon: "REV", title: "Overseas Admission: SOP Review", amount: "₹2500", desc: "Get your SOP thoroughly reviewed for stronger admission impact." },
  { icon: "INT", title: "Interview Prep Session", amount: "₹2000", desc: "Practice and refine interview performance with guided feedback." }
];

const testimonials = [
  {
    quote: "She is a true healer who is adept and well equipped to heal holistically. Her depth in music and spirituality is evident in everything she does.",
    name: "Dr. Manisha Bose",
    role: "Lecturer, Assumption University Thailand",
    image: "assets/testimonials/manisha.jpg"
  },
  {
    quote: "Dr Anuradha is an incredibly warm teacher, and her wisdom is amazing. Discovering her writings is like finding spiritual gold.",
    name: "Jasmine Vasudeva",
    role: "Content Writer and Food Blogger",
    image: "assets/testimonials/jasmine.jpg"
  },
  {
    quote: "Doctors usually treat the body and mind, but Anuradha goes much beyond and heals the soul. Her talks and books are deeply therapeutic.",
    name: "P. N. N. Iyer",
    role: "Economist, MBA Professor, Corporate Consultant",
    image: "assets/testimonials/pnn.jpg"
  },
  {
    quote: "She is a beautiful bridge between modern science and ancient spirituality. Her consultations are deep and holistic.",
    name: "Dr. Asha Kumari",
    role: "Assistant Professor, Biochemistry",
    image: "assets/testimonials/asha.jpg"
  },
  {
    quote: "Her website is a culmination of a sincere life journey in medical science, music, and meditation. Her intent to help people is truly commendable.",
    name: "Kavita Iyer",
    role: "Cofounder & Managing Director, Young Artiste",
    image: "assets/testimonials/kavita.jpg"
  },
  {
    quote: "A rare combination of doctor, author, and spiritual guide. Her presence is illuminating and her work deeply transformative.",
    name: "Dr. Pallavi Kwatra",
    role: "Doctor, Entrepreneur, Author & Publisher",
    image: "assets/testimonials/pallavi.jpg"
  }
];

function makeFeatureLi(item) {
  const li = document.createElement("li");
  if (typeof item === "string") {
    li.textContent = item;
    return li;
  }
  li.textContent = item.text;
  if (item.excluded) li.classList.add("not-included");
  return li;
}

function planCardHTML(type, details) {
  const listItems = details.features
    .map((feature) => {
      const li = makeFeatureLi(feature);
      return li.outerHTML;
    })
    .join("");

  return `
    <article class="plan-card">
      <p class="plan-type">${type}</p>
      <h3>${details.name}</h3>
      <p class="price">${details.price}</p>
      <ul class="features">${listItems}</ul>
      <a class="btn btn-primary" href="#contact">Buy Now</a>
    </article>
  `;
}

function renderPlans(key) {
  const target = document.getElementById("plan-cards");
  const data = plansData[key];
  target.innerHTML = planCardHTML("Standard", data.standard) + planCardHTML("Premium", data.premium);
}

function setupPlanTabs() {
  const tabs = document.querySelectorAll(".plan-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderPlans(tab.dataset.plan);
    });
  });
  renderPlans("school89");
}

function renderCustomServices() {
  const host = document.getElementById("custom-grid");
  host.innerHTML = customServices
    .map(
      (service) => `
      <article class="custom-card">
        <div class="icon">${service.icon}</div>
        <h3>${service.title}</h3>
        <p class="amount">${service.amount}</p>
        <p>${service.desc}</p>
        <a class="btn btn-primary" href="#contact">Buy Now</a>
      </article>
    `
    )
    .join("");
}

let testimonialIndex = 0;

function renderTestimonial() {
  const t = testimonials[testimonialIndex];
  const card = document.getElementById("testimonial-card");
  card.innerHTML = `
    <div class="testimonial-head">
      <img src="${t.image}" alt="${t.name}" />
      <div>
        <p class="who">${t.name}</p>
        <p class="role">${t.role}</p>
      </div>
    </div>
    <blockquote>"${t.quote}"</blockquote>
  `;
}

function setupTestimonials() {
  document.getElementById("prev-testimonial").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial();
  });

  document.getElementById("next-testimonial").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonial();
  });

  renderTestimonial();
}

function setupMenu() {
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const expanded = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(expanded));
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupActiveNav() {
  const sections = [...document.querySelectorAll("main section")];
  const navAnchors = [...document.querySelectorAll(".nav-links a")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupForm() {
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    note.textContent = "";

    if (!form.checkValidity()) {
      note.textContent = "Please fill all fields correctly before sending.";
      note.style.color = "#b12828";
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const message = formData.get("message");

    const text = `Name: ${name}%0APhone: ${phone}%0AEmail: ${email}%0ARequest: ${message}`;
    const whatsapp = `https://wa.me/918527535701?text=${text}`;

    window.open(whatsapp, "_blank", "noopener");
    note.textContent = "Enquiry ready. WhatsApp has been opened with your details.";
    note.style.color = "#1f7b4e";
    form.reset();
  });
}

setupPlanTabs();
renderCustomServices();
setupTestimonials();
setupMenu();
setupActiveNav();
setupForm();
