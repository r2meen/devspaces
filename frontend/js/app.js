const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  R = document.documentElement;
let name = "there",
  dark = matchMedia("(prefers-color-scheme: dark)").matches;
try {
  const s = localStorage.th;
  if (s) dark = s == "dark";
} catch (e) {}
function theme() {
  R.dataset.theme = dark ? "dark" : "light";
  $("#tg").textContent = dark ? "☀ Day" : "☾ Night";
}
theme();
$("#tg").onclick = () => {
  dark = !dark;
  theme();
  try {
    localStorage.th = R.dataset.theme;
  } catch (e) {}
};
function tab(t) {
  $$("[data-p]").forEach((p) => (p.hidden = p.dataset.p != t));
  $$("[data-t]").forEach((b) =>
    b.setAttribute("aria-current", b.dataset.t == t),
  );
}
$$("[data-t]").forEach((b) => (b.onclick = () => tab(b.dataset.t)));
tab("Dashboard");
function route() {
  const h = location.hash.slice(1),
    v = ["login", "signup", "app"].includes(h) ? h : "";
  ["login", "signup", "app"].forEach((i) => ($("#" + i).hidden = i != v));
  $("#home").hidden = $("#rest").hidden = !!v;
  $("#hi").textContent = "Hello, " + name;
  $("#pn").value = name;
  if (v) scrollTo(0, 0);
  else if (h) document.getElementById(h)?.scrollIntoView();
}
addEventListener("hashchange", route);
route();
$("#pn").oninput = (e) => {
  name = e.target.value;
  $("#hi").textContent = "Hello, " + name;
};
$$(".go").forEach(
  (b) =>
    (b.onclick = () => {
      const a = b.parentNode,
        f = [...a.querySelectorAll("input")];
      if (f.some((i) => !i.value.trim() || !i.checkValidity())) {
        a.querySelector("[role=alert]").textContent =
          "Fill in every field with a valid email.";
        return;
      }
      name = a.id == "signup" ? f[0].value : f[0].value.split("@")[0];
      f.forEach((i) => (i.value = ""));
      location.hash = "app";
    }),
);
function el(tag, text) {
  const e = document.createElement(tag);
  e.textContent = text;
  return e;
}
function task(n, s) {
  const d = el("div", "");
  d.className = "card";
  d.append(el("p", n));
  const c = el("select", "");
  ["To Do", "In Progress", "Completed"].forEach((x) =>
    c.append(el("option", x)),
  );
  c.value = s;
  c.setAttribute("aria-label", "Status of " + n);
  d.append(c);
  $("#list").append(d);
}
task("Login API", "To Do");
task("Chat notifications", "To Do");
task("Database schema", "In Progress");
task("Set up repository", "Completed");
$$(".send").forEach((s) => {
  const i = s.querySelector("input"),
    go = () => {
      const v = i.value.trim();
      if (!v) return;
      if (s.parentNode.dataset.p == "Tasks") task(v, "To Do");
      else {
        const m = el("div", "");
        m.className = "m";
        m.append(el("b", "You"), el("p", v));
        s.before(m);
      }
      i.value = "";
    };
  s.querySelector("button").onclick = go;
  i.onkeydown = (e) => {
    if (e.key == "Enter") go();
  };
});