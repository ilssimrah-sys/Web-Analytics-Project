/* ==========================================================================
   PulseCraft Digital — Interactive UI + Analytics-Ready Helpers
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Ensure dataLayer exists so optional custom pushes never error before GTM loads
  window.dataLayer = window.dataLayer || [];

  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. FAQ Accordion (Great for GTM Click tracking)
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0px";
    });
  });

  // 3. Pricing Monthly / Annual Toggle (Services Page)
  const billingButtons = document.querySelectorAll(".toggle-btn");
  const priceValues = document.querySelectorAll("[data-monthly][data-annual]");
  billingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      billingButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cycle = btn.dataset.billing;
      priceValues.forEach((el) => {
        el.textContent = cycle === "annual" ? el.dataset.annual : el.dataset.monthly;
      });
    });
  });

  // 4. Plan Selection Buttons -> Redirect to Contact with preselected plan
  const planButtons = document.querySelectorAll("[data-plan]");
  planButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const planName = btn.dataset.plan;
      // Optional GTM Custom Event push for classroom demos:
      window.dataLayer.push({
        event: "select_plan_click",
        plan_name: planName
      });
    });
  });

  // 5. Blog Category Filter (Blog Page)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const blogCards = document.querySelectorAll(".blog-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.dataset.filter;
      blogCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 6. Reading Progress Bar (Blog Page)
  const progressBar = document.getElementById("reading-progress");
  if (progressBar) {
    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct + "%";
    });
  }

  // 7. Footer Newsletter Form (Inline Success -> Great for Element Visibility Trigger)
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterSuccess = document.getElementById("newsletter-success");
  if (newsletterForm && newsletterSuccess) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      if (emailInput && emailInput.value.trim()) {
        window.dataLayer.push({
          event: "newsletter_signup",
          form_location: "footer"
        });
        newsletterForm.reset();
        newsletterSuccess.hidden = false;
      }
    });
  }

  // 8. Contact Form Submission -> Redirects to thank-you.html
  //    (Allows testing GTM Form Submission trigger, Custom Event, AND /thank-you.html Page View conversion)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    // Pre-select service if passed via URL query string (e.g., contact.html?plan=Growth)
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get("plan");
    const serviceSelect = document.getElementById("service");
    if (planParam && serviceSelect) {
      const msgBox = document.getElementById("message");
      if (msgBox && !msgBox.value) {
        msgBox.value = `Hi PulseCraft team, I am interested in the ${planParam} plan.`;
      }
    }

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("full-name").value.trim();
      const service = document.getElementById("service").value;
      const budget = document.getElementById("budget").value;

      window.dataLayer.push({
        event: "contact_form_submitted",
        lead_service: service,
        lead_budget: budget
      });

      const query = new URLSearchParams({
        name: name || "Friend",
        service: service || "General Inquiry"
      });
      // Slight delay (150ms) so GTM tags firing on Form Submission have time to dispatch cleanly
      setTimeout(() => {
        window.location.href = `thank-you.html?${query.toString()}`;
      }, 150);
    });
  }

  // 9. Thank You Page Personalization
  const tyName = document.getElementById("ty-user-name");
  const tyService = document.getElementById("ty-service-name");
  if (tyName || tyService) {
    const params = new URLSearchParams(window.location.search);
    if (tyName && params.get("name")) tyName.textContent = params.get("name");
    if (tyService && params.get("service")) tyService.textContent = params.get("service");
  }
});
