document.addEventListener("DOMContentLoaded", () => {
  const c = document.getElementById("updates-container"),
        r = document.getElementById("refresh-btn"),
        h = document.querySelector(".hamburger"),
        u = [
          { t: "AI Trends 2026", s: "Rise of generative AI." },
          { t: "Web Dev Frameworks", s: "React, Vue, Svelte evolve." },
          { t: "Cloud Platforms", s: "Supabase & MongoDB Atlas traction." }
        ];

  // Load updates
  const load = () => {
    c.innerHTML = u.map(x =>
      `<div class="update-card"><h3>${x.t}</h3><p>${x.s}</p></div>`
    ).join("");
  };
  load();
  r.onclick = load;

  // Hamburger toggle
  h.onclick = () => document.querySelector(".nav-links").classList.toggle("show");

  // Navigation single-page view
  document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href").startsWith("#")) {
      link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        document.querySelectorAll("main section").forEach(sec => sec.style.display = "none");
        target.style.display = "block";

        // Keep footer visible
        document.querySelector("footer").style.display = "block";

        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });

  // Contact form feedback
  const form = document.querySelector("form");
  const formMessage = document.getElementById("form-message");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.querySelector("input[type='text']").value.trim();
    formMessage.textContent = name 
      ? `✅ Thank you, ${name}, for reaching out! Eliud will get back to you soon.` 
      : "✅ Thank you for reaching out, Eliud will get back to you soon!";
    form.reset();
  });
});











