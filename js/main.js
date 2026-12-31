{
  const $ = id => document.getElementById(id);
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const nodes = [...document.querySelectorAll("[data-i]")];
  TEXT.ar = Object.fromEntries(nodes.map(n => [n.dataset.i, n.textContent]));
  let lang = "ar", cat = "all";

  /* Videos */
  function drawVideos() {
    const day = new Intl.DateTimeFormat({ ar: "ar-TN", fr: "fr-FR", en: "en-GB" }[lang], { day: "numeric", month: "long", year: "numeric" });
    $("chips").innerHTML = Object.entries(UI[lang].cats).map(([k, t]) => `<button type="button" data-cat="${k}" aria-pressed="${k === cat}">${t}</button>`).join("");
    $("rail").innerHTML = VIDEOS.filter(v => cat === "all" || v.cat === cat).map(v => `
      <a href="https://www.instagram.com/reel/${v.id}/" target="_blank" rel="noopener">
        <span class="shot"><img src="assets/videos/${v.id}.jpg" alt=""><svg aria-hidden="true"><use href="#play"/></svg></span>
        <b>${v[lang]}</b><time datetime="${v.date}">${day.format(new Date(v.date + "T12:00"))}</time>
      </a>`).join("");
    $("rail").scrollLeft = 0;
  }
  $("chips").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    cat = b.dataset.cat; drawVideos();
    $("chips").querySelector(`[data-cat=${cat}]`).focus();
  });
  const slide = step => {
    const card = $("rail").firstElementChild, dir = document.documentElement.dir === "rtl" ? -1 : 1;
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (card) $("rail").scrollBy({ left: step * dir * (card.offsetWidth + 22) * 2, behavior: calm ? "auto" : "smooth" });
  };
  $("prev").onclick = () => slide(-1);
  $("next").onclick = () => slide(1);

  /* Calendar of traditions */
  function drawYear() {
    const loc = { ar: "ar-TN", fr: "fr-FR", en: "en-GB" }[lang];
    $("months").innerHTML = Array.from({ length: 12 }, (_, m) => {
      const d = new Date(2027, m, 5), name = s => new Intl.DateTimeFormat(loc, { month: s }).format(d);
      return `<span><b>${name("short")}</b><i>${m + 1}</i></span>`;
    }).join("");
    $("year").innerHTML = YEAR.map(y => {
      const [name, when, text] = y[lang], pic = `<img src="assets/${y.img}.jpg" alt="">`;
      return `<li>
        <div class="bar${y.moon ? " moon" : ""}" style="grid-column:${y.from}/${y.to + 1}"></div>
        <div class="what${y.from > 6 ? " late" : ""}" style="--from:${y.from};--to:${y.to}">
          ${y.reel ? `<a href="https://www.instagram.com/reel/${y.reel}/" target="_blank" rel="noopener" aria-label="${name}">${pic}<svg aria-hidden="true"><use href="#play"/></svg></a>` : `<span class="pic">${pic}</span>`}
          <div><h3>${name}</h3><b>${when}</b><p>${text}</p></div>
        </div>
      </li>`;
    }).join("");
  }

  /* Two pages in one file: home, and the town page (#ville, #mots, #traditions, #visite, #zman) */
  function route() {
    const id = location.hash.slice(1), target = id && document.getElementById(id);
    const view = target && target.closest(".v-town") ? "town" : "home";
    if (view === document.body.dataset.view) return;
    document.body.dataset.view = view;
    const top = !target || id === "top" || id === "ville";
    if (top) scrollTo({ top: 0, behavior: "instant" }); else target.scrollIntoView({ behavior: "instant" });
  }
  addEventListener("hashchange", route);
  document.querySelector("footer a[href='#top']").addEventListener("click", e => { e.preventDefault(); scrollTo({ top: 0 }); });

  /* Languages */
  // French puts a space before ? ! : ; and inside « »: keep it from breaking across lines
  const tidy = s => lang === "fr" ? s.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0") : s;
  function setLang(l) {
    lang = TEXT[l] ? l : "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    nodes.forEach(n => { n.textContent = tidy(TEXT[lang][n.dataset.i]); });
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("prev").ariaLabel = UI[lang].prev; $("next").ariaLabel = UI[lang].next;
    if (!$("ready").hidden) compose();
    drawVideos(); drawYear(); store.set("lang", lang);
  }
  document.querySelector(".lang").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setLang(b.dataset.lang); });

  /* Phone menu */
  const menu = open => { $("links").classList.toggle("open", open); $("menu").setAttribute("aria-expanded", open); };
  $("menu").onclick = () => menu(!$("links").classList.contains("open"));
  $("links").addEventListener("click", () => menu(false));
  addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });

  /* Contact: no server, so the page prepares a message for the visitor to send by email or DM */
  const form = $("form"), fields = ["f-name", "f-reach", "f-idea"];
  function compose() {
    const t = TEXT[lang], goal = $("g-sponsor").checked ? t.f2 : t.f1;
    $("msg").textContent = [`${t.f0}: ${goal}`, `${t.f3}: ${$("f-name").value.trim()}`, `${t.f4}: ${$("f-reach").value.trim()}`, "", $("f-idea").value.trim()].join("\n");
    $("wa").href = `https://wa.me/21655721551?text=${encodeURIComponent($("msg").textContent)}`;
    $("mail").href = `mailto:jci.maamoura@gmail.com?subject=${encodeURIComponent("Foundou El Maamoura: " + goal)}&body=${encodeURIComponent($("msg").textContent.replace(/\n/g, "\r\n"))}`;
  }
  form.addEventListener("submit", e => { e.preventDefault(); compose(); $("copy").textContent = TEXT[lang].r2; $("ready").hidden = false; $("ready").focus(); });
  form.addEventListener("input", () => {
    $("ready").hidden = true;
    store.set("draft", JSON.stringify({ s: $("g-sponsor").checked, v: fields.map(f => $(f).value) }));
  });
  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText($("msg").textContent); $("copy").textContent = UI[lang].copied; }
    catch { getSelection().selectAllChildren($("msg")); $("copy").textContent = UI[lang].failed; }
  };
  try { const d = JSON.parse(store.get("draft")); if (d) { $("g-sponsor").checked = d.s; $("g-video").checked = !d.s; fields.forEach((f, i) => { $(f).value = d.v[i] || ""; }); } } catch {}

  const asked = location.hash.slice(1);
  route();
  setLang(["ar", "fr", "en"].includes(asked) ? asked : store.get("lang") || "ar");
}
