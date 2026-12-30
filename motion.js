// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // One clean step, one soft step, a long pull, a snap
  function scene(p) {
    const a = part(p, 0, 0.24), b = part(p, 0.44, 0.76), s = part(p, 0.8, 0.85), e = part(p, 0.88, 1); const x = 60 + a * 230 + b * 46 + e * 240, y = 510 - Math.sin(a * Math.PI) * 130 - b * 190 - s * 50 + (e > 0 ? e * 240 - Math.sin(e * Math.PI) * 60 : 0) - (p > 0.24 && p < 0.44 ? 0 : 0), r = Math.sin(a * Math.PI) * -14 - b * 16 + s * 6 + e * 10, on = p > 0.24;
    $("fo").setAttribute("transform", `translate(${x} ${y}) rotate(${r})`); $("gs").style.opacity = on ? 1 : 0; const g = $("gb"), sx = x + 14, sy = y + 6, st = (g0, k) => { const w = 34 - b * 22, my = (512 + sy) / 2, x0 = 300 + g0 * 46, x1 = sx + g0 * 44, mx = (x0 + x1) / 2 + g0 * -20 * b; return `<path d="M${x0 - 30} 514Q${mx - w / 2} ${my} ${x1 - 18} ${sy}H${x1 + 18}Q${mx + w / 2} ${my} ${x0 + 30} 514Z"/>`; };
    g.innerHTML = `<g fill="#ff5fa8"><path d="M${236 - (on ? 14 : 0)} 516Q262 ${on ? 496 : 486} 300 ${on ? 498 : 484}T${364 + (on ? 14 : 0)} 516Q300 534 ${236 - (on ? 14 : 0)} 516Z"/>${b > 0 && s <= 0 ? st(-1) + st(0) + st(1) : ""}${s > 0 ? `<path d="M276 508Q300 ${508 - 70 * (1 - s) - 14} 324 508Z"/>` : ""}</g>`;
    $("ow").style.opacity = p > 0.27 && p < 0.98 ? 1 : 0; $("gt").textContent = p < 0.48 ? "Hm." : p < 0.8 ? "No no no" : "Pop!";
  }
  const AT = [0, 0.26, 0.48, 0.8]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
