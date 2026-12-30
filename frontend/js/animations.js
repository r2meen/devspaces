(() => {
  const R = document.documentElement,
    Q = document.getElementById("quotes");
  const o = new IntersectionObserver(
    (a) => a.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(
      "footer>p,#rest h2,#rest .row>div,#rest .card,#rest .mq,#quotes,.faq details,.cta,footer>div",
    )
    .forEach((n, i) => {
      n.classList.add("rv");
      n.style.transitionDelay = (i % 3) * 0.12 + "s";
      o.observe(n);
    });
})();