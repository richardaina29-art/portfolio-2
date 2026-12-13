const profileLinks = {
  email: "richardainaa@gmail.com",
  whatsapp: "+2349063823769",
  github: "richardaina29-art",
  linkedin: "richard-aina-642799446",
  instagram: "richardaina_1"
};

const socialUrls = {
  email: (value) => `mailto:${value}`,
  whatsapp: (value) => `https://wa.me/+2349063823769/${value.replace(/\D/g, "")}`,
  github: (value) => `https://github.com/richardaina29-art/${value}`,
  linkedin: (value) => `https://www.linkedin.com/in/richard-aina-642799446/${value}`,
  instagram: (value) => `https://www.instagram.com/richardaina_1?gwpx=a3FjYTkzcGlvdzI2/${value}`
};

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

document.querySelectorAll("[data-social]").forEach((link) => {
  const platform = link.dataset.social;
  const value = profileLinks[platform];
  if (!value) return;

  link.href = socialUrls[platform](value);
  if (platform === "email" && link.matches("[data-contact-label]")) {
    link.textContent = value;
  }
});

document.querySelectorAll("[data-contact-label='email']").forEach((element) => {
  element.textContent = profileLinks.email;
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");

if (menuToggle && primaryMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryMenu.classList.toggle("is-open", !isOpen);
  });

  primaryMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryMenu.classList.remove("is-open");
    });
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const senderEmail = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${senderEmail})`);
    window.location.href = `mailto:${profileLinks.email}?subject=${subject}&body=${body}`;
  });
}

document.querySelectorAll("[data-print]").forEach((button) => {
  button.addEventListener("click", () => window.print());
});