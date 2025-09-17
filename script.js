// Smooth page transition
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a");
  links.forEach(link => {
    link.addEventListener("click", e => {
      const target = link.getAttribute("href");
      if (target && target.endsWith(".html")) {
        e.preventDefault();
        document.body.classList.add("fade-out");
        setTimeout(() => {
          window.location.href = target;
        }, 600); // wait for fade animation
      }
    });
  });
});
