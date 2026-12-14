(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
  const CITY = { 台北: "fly", 台北方向: "fly", 羅馬: "rome", 龐貝: "rome", 佛羅倫斯: "florence", 威尼斯: "venice", 米蘭: "milan" };
  const SHORT = ["起飛", "落地", "梵蒂岡", "龐貝", "競技場", "舊城", "到佛羅倫斯", "烏菲茲", "大衛", "到威尼斯", "總督宮", "到米蘭", "最後的晚餐", "Outlet", "金四角", "回程"];
  const GROUPS = [
    { key: "rome", name: "羅馬", days: [2, 3, 4, 5, 6] },
    { key: "florence", name: "佛羅倫斯", days: [7, 8, 9] },
    { key: "venice", name: "威尼斯", days: [10, 11] },
    { key: "milan", name: "米蘭", days: [12, 13, 14, 15] },
  ];
  const VIEWS = ["overview", "days", "book", "stay", "move", "budget", "pack"];
  const ALIAS = {
    tickets: "book", bookings: "book", hotels: "stay", luggage: "move", verdict: "move",
    route: "overview", season: "overview", shop: "overview", credits: "overview",
    checklist: "pack", nights: "days",
  };
  const nt = (n) => "NT$" + Math.round(n).toLocaleString("zh-Hant");

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || "{}"); } catch (e) { return {}; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 私密視窗 */ } },
  };
  const TASK_KEY = "j-italy-tasks";
  // 資料裡標 done 的預設打勾；使用者自己勾過的以瀏覽器紀錄為準。
  const taskDone = () => {
    const d = {};
    TASKS.forEach((t) => { if (t.done) d[t.id] = true; });
    return Object.assign(d, store.get(TASK_KEY));
  };
  const PACK_KEY = "j-italy-pack";

  // ── 日期 ──
  const noon = (iso) => new Date(iso + "T12:00:00");
  const TODAY = (() => { const t = new Date(); t.setHours(12, 0, 0, 0); return t; })();
  const START = noon(START_DATE);
  const diff = (a, b) => Math.round((a - b) / 864e5);
  const dayDate = (i) => { const d = new Date(START); d.setDate(d.getDate() + i); return d; };
  const md = (d) => `${d.getMonth() + 1}/${d.getDate()}`;
  const tripIdx = diff(TODAY, START); // 0 = D1
  const inTrip = tripIdx >= 0 && tripIdx < DAYS.length;

  // ── 待訂狀態 ──
  function taskState(t, done) {
    if (done[t.id]) return { key: "done", label: "已完成", order: 9e15 };
    if (!t.from) return { key: "later", label: "當天現場", order: 8e15 };
    const from = noon(t.from), due = noon(t.due);
    const toFrom = diff(from, TODAY), toDue = diff(due, TODAY);
    if (toFrom > 0) return { key: "later", label: `${md(from)} 起，還有 ${toFrom} 天`, order: +from };
    if (toDue < 0) return { key: "late", label: `建議 ${md(due)} 前，已過 ${-toDue} 天`, order: +due - 1e12 };
    if (toDue === 0) return { key: "now", label: "今天是建議期限", order: +due - 5e11 };
    return { key: "now", label: `現在可訂，建議 ${md(due)} 前`, order: +due - 5e11 };
  }
  const sortedTasks = (done) => TASKS.map((t) => ({ t, s: taskState(t, done) })).sort((a, b) => a.s.order - b.s.order);

  // ── 總覽 ──
  function renderStatus() {
    let text;
    if (tripIdx < 0) text = `距出發 ${-tripIdx} 天`;
    else if (inTrip) text = `今天 D${tripIdx + 1}　${DAYS[tripIdx].city}`;
    else text = "旅程已結束";
    $("#hero-chip").textContent = `2027.02.06（六）出發　·　${text}`;
    $("#bar-status").textContent = `2/6 – 2/21　·　${text}`;
  }

  function renderStats() {
    $("#stats").innerHTML = [
      ["16", "天", "2/6 夜航到 2/21 起飛"],
      ["14", "晚", "羅馬 5、佛羅倫斯 3、威尼斯 2、米蘭 4"],
      ["5", "段火車", "全部 Frecciarossa 對號"],
      ["4", "人", "三大一小，兩顆大箱"],
    ].map(([n, u, d]) => `<div><dt>${d}</dt><dd><b>${n}</b>${u}</dd></div>`).join("");
  }

  function renderNow() {
    const done = taskDone();
    const all = sortedTasks(done);
    const open = all.filter((x) => x.s.key !== "done");
    const urgent = open.filter((x) => x.s.key === "late" || x.s.key === "now");
    const upcoming = open.filter((x) => x.s.key === "later" && x.t.from);
    const show = urgent.concat(upcoming).slice(0, Math.max(4, Math.min(urgent.length, 6)));
    $("#now-list").innerHTML = show.length
      ? show.map(({ t, s }) => `
        <li class="s-${s.key}">
          <a href="#task-${t.id}">
            <span class="dot"></span>
            <span class="now-title">${t.title}</span>
            <span class="now-when">${s.label}</span>
          </a>
        </li>`).join("")
      : `<li class="empty">全部訂完了。</li>`;
    const n = TASKS.filter((t) => !done[t.id] && taskState(t, done).key !== "later").length;
    const badge = $("#tab-count");
    badge.textContent = n || "";
    badge.hidden = !n;
  }

  function renderRoute() {
    const total = STOPS.reduce((a, s) => a + (s.nights || 0), 0);
    $("#nightbar").innerHTML = STOPS.filter((s) => s.nights)
      .map((s) => `<span class="c-${s.k}" style="flex:${s.nights / total}">${s.name} ${s.nights} 晚</span>`).join("");
    $("#stops").innerHTML = STOPS.map((s) => `
      <li class="c-${s.k}">
        <div class="stop-main">
          <b>${s.name}</b>${s.nights ? `<i>${s.nights} 晚</i>` : ""}
          <span>${s.sub}</span>
        </div>
        ${s.leg ? `<p class="leg">${s.leg}</p>` : ""}
      </li>`).join("");
  }

  function renderCal() {
    // 週一開頭。2/6 是週六，前面補 5 格空白。
    const lead = (START.getDay() + 6) % 7;
    const head = ["一", "二", "三", "四", "五", "六", "日"].map((w) => `<div class="cal-h">${w}</div>`).join("");
    const blanks = Array.from({ length: lead }, () => `<div class="cal-x"></div>`).join("");
    const cells = DAYS.map((d, i) => {
      const date = dayDate(i);
      const today = i === tripIdx ? " today" : "";
      return `<a class="cal-d c-${CITY[d.city]}${today}" href="#day-${d.n}">
        <span class="cal-date">${md(date)}</span>
        <span class="cal-n">D${d.n}</span>
        <span class="cal-t">${SHORT[i]}</span>
      </a>`;
    }).join("");
    $("#cal").innerHTML = head + blanks + cells;
  }

  function renderRisks() {
    const label = { high: "先解決", mid: "要決定", low: "留意" };
    $("#risks").innerHTML = RISKS.map((r) => `
      <article class="risk r-${r.level}">
        <p class="tag">${label[r.level]}</p>
        <h3>${r.title}</h3>
        <p>${r.body}</p>
      </article>`).join("");
  }

  function renderSeason() {
    $("#season-grid").innerHTML = SEASON.map(([place, tag, body]) => `
      <article class="card">
        <p class="tag">${place}</p>
        <h3>${tag}</h3>
        <p>${body}</p>
      </article>`).join("");
    $("#shop").innerHTML = SHOP.map(([date, k, title, body]) => `
      <li class="c-${k}">
        <time>${date}</time>
        <div><b>${title}</b><span>${body}</span></div>
      </li>`).join("");
  }

  // ── 每日 ──
  function dayHtml(day) {
    const i = day.n - 1;
    const date = dayDate(i);
    const k = CITY[day.city];
    const tix = TASKS.filter((t) => t.days && t.days.includes(day.n) && t.must);
    const isEve = (t) => /^\d\d:\d\d$/.test(t) && t >= "18:00";
    let eveMarked = false;
    const slots = day.slots.map((s) => {
      let sep = "";
      if (!eveMarked && isEve(s.t)) { eveMarked = true; sep = `<li class="eve-sep">晚上</li>`; }
      return `${sep}<li class="${s.buf ? "buf" : ""}${isEve(s.t) ? " eve" : ""}">
        <time>${s.t}</time>
        <div><b>${s.title}</b>${s.buf ? `<em>不能晚</em>` : ""}<span>${s.d}</span></div>
      </li>`;
    }).join("");
    const stay = day.hotel.checkIn === "—"
      ? `<dt>今晚</dt><dd>${day.hotel.name}　${day.hotel.arrive}</dd>`
      : `<dt>今晚</dt><dd>${day.hotel.name}</dd><dt>抵達</dt><dd>${day.hotel.arrive}${/^\d/.test(day.hotel.checkIn) ? `（標準入住 ${day.hotel.checkIn}）` : ""}</dd>`;
    return `
      <article class="day c-${k}${i === tripIdx ? " today" : ""}" id="day-${day.n}">
        <button class="day-sum" type="button" aria-expanded="false" aria-controls="day-body-${day.n}">
          <span class="day-date"><b>${md(date)}</b><i>週${WEEK[date.getDay()]}</i></span>
          <img class="day-thumb" src="${day.cover}" alt="" loading="lazy" />
          <span class="day-meta">
            <span class="day-n">D${day.n}　${day.city}${i === tripIdx ? "　· 今天" : ""}</span>
            <strong>${day.title}</strong>
            <span class="badges">
              <span class="badge">${day.transport.mode}</span>
              ${tix.map((t) => `<span class="badge tix">要訂票</span>`).slice(0, 1).join("")}
            </span>
          </span>
          <span class="chev" aria-hidden="true"></span>
        </button>
        <div class="day-body" id="day-body-${day.n}" hidden>
          <div class="day-grid">
            <ol class="timeline">${slots}</ol>
            <aside>
              <div class="box">
                <h4>交通</h4>
                <p><b>${day.transport.mode}</b></p>
                <p>${day.transport.detail}</p>
                <p class="note">${day.rent.reason}</p>
              </div>
              <div class="box">
                <h4>住宿</h4>
                <dl class="kv">${stay}</dl>
                <p class="note">${day.stay}</p>
              </div>
              ${tix.length ? `<div class="box">
                <h4>這天用到的票</h4>
                <ul class="tix-list">${tix.map((t) => `<li><a href="#task-${t.id}">${t.title}</a></li>`).join("")}</ul>
              </div>` : ""}
              <div class="photos">
                ${day.photos.map((p) => `<figure>
                  <img src="${p.src}" alt="${p.cap}" loading="lazy" />
                  <figcaption>${p.cap}</figcaption>
                </figure>`).join("")}
              </div>
            </aside>
          </div>
          <nav class="day-nav">
            ${day.n > 1 ? `<a href="#day-${day.n - 1}">← D${day.n - 1}</a>` : `<span></span>`}
            ${day.n < DAYS.length ? `<a href="#day-${day.n + 1}">D${day.n + 1} →</a>` : `<span></span>`}
          </nav>
        </div>
      </article>`;
  }

  function renderDays() {
    $("#strip").innerHTML = DAYS.map((d, i) => `
      <a class="c-${CITY[d.city]}${i === tripIdx ? " today" : ""}" href="#day-${d.n}" data-n="${d.n}">
        <b>${md(dayDate(i))}</b><span>${SHORT[i]}</span>
      </a>`).join("");

    const byN = (n) => DAYS[n - 1];
    const stayOf = (key) => STAYS.find((s) => s.id === key);
    let html = dayHtml(byN(1));
    GROUPS.forEach((g) => {
      const s = stayOf(g.key);
      const a = noon(s.inn), b = noon(s.out);
      html += `
        <header class="city-head c-${g.key}">
          <h3>${g.name}</h3>
          <p>${md(a)} – ${md(b)}　·　${s.nights} 晚　·　${s.place.replace(/^\S+\s/, "")}</p>
        </header>` + g.days.map((n) => dayHtml(byN(n))).join("");
    });
    html += `<header class="city-head c-fly"><h3>回程</h3><p>2/21 米蘭 MXP → 2/22 清晨桃園</p></header>` + dayHtml(byN(16));
    $("#day-list").innerHTML = html;
  }

  function setDay(el, open) {
    el.classList.toggle("open", open);
    $(".day-sum", el).setAttribute("aria-expanded", open);
    $(".day-body", el).hidden = !open;
  }
  function openDay(n, scroll) {
    const el = $(`#day-${n}`);
    if (!el) return;
    setDay(el, true);
    $$("#strip a").forEach((a) => a.classList.toggle("on", +a.dataset.n === n));
    const chip = $(`#strip a[data-n="${n}"]`);
    if (chip) chip.scrollIntoView({ block: "nearest", inline: "center" });
    if (scroll) el.scrollIntoView({ block: "start" });
  }
  function syncToggleAll() {
    const allOpen = $$(".day").every((d) => d.classList.contains("open"));
    $("#toggle-all").textContent = allOpen ? "全部收合" : "全部展開";
  }

  // ── 待訂 ──
  function renderTasks() {
    const done = taskDone();
    const all = sortedTasks(done);
    const sections = [
      ["late", "已過建議期限"],
      ["now", "現在可以訂"],
      ["later", "還沒到時間"],
      ["done", "已完成"],
    ];
    $("#task-list").innerHTML = sections.map(([key, title]) => {
      const rows = all.filter((x) => x.s.key === key);
      if (!rows.length) return "";
      return `<section class="task-group g-${key}">
        <h3>${title}<i>${rows.length}</i></h3>
        ${rows.map(({ t, s }) => `
          <article class="task s-${s.key}" id="task-${t.id}">
            <label class="task-check">
              <input type="checkbox" data-task="${t.id}" ${done[t.id] ? "checked" : ""} />
              <span class="sr">標記完成：${t.title}</span>
            </label>
            <div class="task-main">
              <p class="task-when">${t.must ? "必訂" : "建議"}　·　${s.label}</p>
              <h4>${t.title}</h4>
              <p>${t.body}</p>
              ${t.premium ? `<p class="premium${t.premium.rec ? " rec" : ""}"><b>${t.premium.rec ? "值得升級" : "可選升級"}：${t.premium.name}</b>${t.premium.note}</p>` : ""}
              ${t.url ? `<a class="btn small" href="${t.url}" ${t.url[0] === "#" ? "" : `target="_blank" rel="noopener"`}>${t.link}</a>` : ""}
            </div>
          </article>`).join("")}
      </section>`;
    }).join("");
    const n = TASKS.filter((t) => done[t.id]).length;
    progress($("#book-progress"), n, TASKS.length);
  }

  function progress(el, n, total) {
    el.innerHTML = `<span>${n} / ${total}</span><div class="meter"><i style="width:${(n / total) * 100}%"></i></div>`;
  }

  // ── 住宿 ──
  function renderStays() {
    $("#hotel-list").innerHTML = STAYS.map((s) => {
      const apt = aptTotal(s), h2 = hotel3Total(s), hi = highHotelTotal(s), hiApt = highAptTotal(s);
      const a = noon(s.inn), b = noon(s.out);
      if (s.booked) {
        const k = s.booked;
        return `
      <article class="stay c-${s.id}">
        <header>
          <div>
            <h3>${k.name}</h3>
            <p>${k.addr}</p>
          </div>
          <p class="stay-dates"><b>${md(a)} – ${md(b)}</b>${s.nights} 晚</p>
        </header>
        <div class="stay-opts one">
          <div class="opt pick">
            <p class="tag">已訂${k.rooms ? `　·　${k.rooms} 間　·　${k.room}` : ""}</p>
            <p><b>位置</b>　${k.near}</p>
            <p><b>優惠</b>　${k.perks}</p>
            <p><b>取消</b>　${k.cancel}</p>
            ${k.total ? `<p class="price"><b>${nt(twd(k.total, k.cur))}</b>€ ${k.total.toLocaleString("en-US")} 含稅　·　${k.rooms} 間 × ${s.nights} 晚</p>` : `<p class="price">房價還沒登記，預算頁先用估的。</p>`}
          </div>
        </div>
      </article>`;
      }
      return `
      <article class="stay c-${s.id}">
        <header>
          <div>
            <h3>${s.place}</h3>
            <p>${s.why}</p>
          </div>
          <p class="stay-dates"><b>${md(a)} – ${md(b)}</b>${s.nights} 晚</p>
        </header>
        <div class="stay-opts">
          <div class="opt pick">
            <p class="tag">建議　·　整套公寓</p>
            <h4>${s.apt.name}</h4>
            <p>${s.apt.note}</p>
            <p class="price"><b>${nt(apt)}</b>${s.nights} 晚　·　每晚約 € ${s.apt.night}</p>
            <div class="btns">
              <a class="btn small" href="${bookingApt(s.apt.search, s.inn, s.out)}" target="_blank" rel="noopener">Booking 整套</a>
              <a class="btn small ghost" href="${airbnbSearch(s.apt.search, s.inn, s.out)}" target="_blank" rel="noopener">Airbnb</a>
            </div>
          </div>
          <div class="opt">
            <p class="tag">對照　·　飯店 ${PARTY.hotelRooms} 間</p>
            <h4>${s.hotel3.name}</h4>
            <p>${s.hotel3.note}</p>
            <p class="price"><b>${nt(h2)}</b>比整套多 ${nt(h2 - apt)}</p>
            <div class="btns">
              <a class="btn small ghost" href="${bookingHotelSearch(s.place, s.inn, s.out)}" target="_blank" rel="noopener">Booking ${PARTY.hotelRooms} 間</a>
            </div>
          </div>
          <div class="opt">
            <p class="tag">最高等</p>
            <h4>${s.high.name}</h4>
            <p>${s.high.note}</p>
            <p class="price"><b>${nt(hi)}</b>${PARTY.hotelRooms} 間　·　豪華整套約 ${nt(hiApt)}</p>
            <div class="btns">
              <a class="btn small ghost" href="${bookingHotelSearch(s.place, s.inn, s.out)}" target="_blank" rel="noopener">Booking 搜尋</a>
            </div>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  // ── 交通 ──
  function renderMove() {
    $("#legs").innerHTML = COMPARE.map(([leg, train, taxi]) => `
      <article class="leg-card">
        <h3>${leg}</h3>
        <dl class="kv">
          <dt>大眾運輸</dt><dd>${train}</dd>
          <dt>計程車</dt><dd>${taxi}</dd>
        </dl>
      </article>`).join("");
    $("#luggage-body").innerHTML = LUGGAGE.map(([d, leg, how]) =>
      `<tr><td class="mono">${d}</td><td>${leg}</td><td>${how}</td></tr>`).join("");
  }

  // ── 預算 ──
  function renderBudget() {
    const groups = [];
    let std = 0, high = 0;
    BUDGET_ROWS.forEach((row) => {
      const s = rowStd(row), h = rowHigh(row);
      std += s; high += h;
      let g = groups.find((x) => x.name === row.group);
      if (!g) { g = { name: row.group, std: 0, high: 0, rows: [] }; groups.push(g); }
      g.std += s; g.high += h; g.rows.push({ row, s, h });
    });

    $("#budget-summary").innerHTML = `
      <article>
        <p class="tag">普通</p>
        <h3>${nt(std)}</h3>
        <p>每人約 ${nt(std / PARTY.size)}</p>
        <p class="muted">經濟艙、Freccia 2 等、整套公寓</p>
      </article>
      <article class="high">
        <p class="tag">全部最高等</p>
        <h3>${nt(high)}</h3>
        <p>每人約 ${nt(high / PARTY.size)}</p>
        <p class="muted">商務艙拆票、Freccia Business、五星 ${PARTY.hotelRooms} 間</p>
      </article>`;

    const bar = (label, key, total) => `
      <div class="bbar">
        <p><b>${label}</b><span>${nt(total)}</span></p>
        <div class="bbar-track">${groups.map((g, i) =>
          `<i class="g${i}" style="flex:${g[key] / total}" title="${g.name} ${nt(g[key])}"></i>`).join("")}</div>
      </div>`;
    $("#budget-bars").innerHTML = bar("普通", "std", std) + bar("最高等", "high", high) + `
      <ul class="legend">${groups.map((g, i) => `
        <li><i class="g${i}"></i><b>${g.name}</b><span>${nt(g.std)}　／　${nt(g.high)}</span></li>`).join("")}</ul>`;

    $("#budget-body").innerHTML = groups.map((g) => `
      <tr class="grp"><th>${g.name}</th><th>${nt(g.std)}</th><th>${nt(g.high)}</th></tr>
      ${g.rows.map(({ row, s, h }) => `<tr>
        <td>${row.name}</td>
        <td><b>${nt(s)}</b><span class="sub">${rowStdNote(row)}</span></td>
        <td><b>${nt(h)}</b><span class="sub">${rowHighNote(row)}</span></td>
      </tr>`).join("")}`).join("");
    $("#budget-foot").innerHTML = `
      <tr><th>四人合計</th><th>${nt(std)}</th><th>${nt(high)}</th></tr>
      <tr><th>每人</th><th>${nt(std / PARTY.size)}</th><th>${nt(high / PARTY.size)}</th></tr>`;
  }

  // ── 清單 ──
  function renderPack() {
    const saved = store.get(PACK_KEY);
    let total = 0, n = 0;
    $("#check-groups").innerHTML = CHECK_GROUPS.map(([name, items], gi) => {
      const rows = items.map((c, ii) => {
        const key = `${gi}-${ii}`;
        total++; if (saved[key]) n++;
        return `<label><input type="checkbox" data-pack="${key}" ${saved[key] ? "checked" : ""} /><span>${c}</span></label>`;
      }).join("");
      const got = items.filter((_, ii) => saved[`${gi}-${ii}`]).length;
      return `<section class="check-group"><h3>${name}<i>${got} / ${items.length}</i></h3>${rows}</section>`;
    }).join("");
    progress($("#pack-progress"), n, total);
  }

  // ── 分頁 ──
  function route() {
    let h = decodeURIComponent(location.hash.slice(1)) || "overview";
    let day = null, task = null;
    let m = h.match(/^day-(\d+)$/);
    if (m) { day = +m[1]; h = "days"; }
    m = h.match(/^task-(.+)$/);
    if (m) { task = m[1]; h = "book"; }
    h = ALIAS[h] || h;
    if (!VIEWS.includes(h)) h = "overview";
    $$(".view").forEach((v) => v.classList.toggle("on", v.id === h));
    $$("#tabs a").forEach((a) => {
      const on = a.getAttribute("href") === "#" + h;
      a.classList.toggle("on", on);
      if (on) { a.setAttribute("aria-current", "page"); a.scrollIntoView({ block: "nearest", inline: "center" }); }
      else a.removeAttribute("aria-current");
    });
    if (day) { openDay(day, true); syncToggleAll(); }
    else if (task) {
      const el = document.getElementById("task-" + task);
      if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1600); }
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ── 事件 ──
  function bind() {
    $("#day-list").addEventListener("click", (e) => {
      const sum = e.target.closest(".day-sum");
      if (sum) {
        const el = sum.closest(".day");
        setDay(el, !el.classList.contains("open"));
        syncToggleAll();
        return;
      }
      const img = e.target.closest(".photos img");
      if (img) showLightbox(img);
    });
    $("#toggle-all").addEventListener("click", () => {
      const days = $$(".day");
      const open = !days.every((d) => d.classList.contains("open"));
      days.forEach((d) => setDay(d, open));
      syncToggleAll();
    });
    $("#task-list").addEventListener("change", (e) => {
      const id = e.target.dataset.task;
      if (!id) return;
      const done = store.get(TASK_KEY);
      done[id] = e.target.checked;
      store.set(TASK_KEY, done);
      renderTasks();
      renderNow();
    });
    $("#check-groups").addEventListener("change", (e) => {
      const key = e.target.dataset.pack;
      if (!key) return;
      const saved = store.get(PACK_KEY);
      saved[key] = e.target.checked;
      store.set(PACK_KEY, saved);
      renderPack();
    });
    $("#pack-reset").addEventListener("click", () => { store.set(PACK_KEY, {}); renderPack(); });

    const box = $("#lightbox");
    const close = () => { box.hidden = true; };
    $(".lb-close", box).addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

    window.addEventListener("hashchange", route);

    // 黏在頂端的日期列要知道 header 多高
    const head = $("#head");
    const setH = () => document.documentElement.style.setProperty("--head-h", head.offsetHeight + "px");
    setH();
    if (window.ResizeObserver) new ResizeObserver(setH).observe(head);
    else window.addEventListener("resize", setH);
  }

  function showLightbox(img) {
    const box = $("#lightbox");
    $("img", box).src = img.src;
    $("img", box).alt = img.alt;
    $("p", box).textContent = img.alt;
    box.hidden = false;
  }

  // ── 首圖輪播 ──
  function heroCycle() {
    const shots = [
      ["photos/italy/rome-colosseum.jpg", "羅馬競技場"],
      ["photos/italy/florence-duomo.jpg", "佛羅倫斯主教堂"],
      ["photos/italy/venice-sanmarco.jpg", "威尼斯聖馬可廣場"],
      ["photos/italy/milan-montenapoleone.jpg", "米蘭 Via Montenapoleone"],
      ["photos/italy/pompeii.jpg", "龐貝"],
    ];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = $("#hero-img"), cap = $("#hero-cap");
    let i = 0;
    setInterval(() => {
      if (!$("#overview").classList.contains("on") || document.hidden) return;
      i = (i + 1) % shots.length;
      const next = new Image();
      next.onload = () => {
        img.classList.add("fade");
        setTimeout(() => {
          img.src = shots[i][0];
          img.alt = shots[i][1];
          cap.textContent = shots[i][1] + "　·　Wikimedia Commons";
          img.classList.remove("fade");
        }, 400);
      };
      next.src = shots[i][0];
    }, 8000);
  }

  function loadCredits() {
    const ul = $("#credit-list");
    fetch("photos/italy-credits.json")
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        ul.innerHTML = rows.map((c) => {
          const artist = (c.artist || "").replace(/<[^>]+>/g, "");
          return `<li><a href="${c.commons}" target="_blank" rel="noopener">${c.file}</a>　${c.license || ""}　${artist}</li>`;
        }).join("") + "<li>米蘭大教堂、迴廊、最後的晚餐與瑞士頁共用，見 photos/credits.json。</li>";
      })
      .catch(() => { ul.innerHTML = "<li>Wikimedia Commons，授權見各檔案頁。</li>"; });
  }

  renderStatus();
  renderStats();
  renderNow();
  renderRoute();
  renderCal();
  renderRisks();
  renderSeason();
  renderDays();
  renderTasks();
  renderStays();
  renderMove();
  renderBudget();
  renderPack();
  bind();
  // 旅途中預設打開今天；出發前打開落地那天。
  setDay($(`#day-${inTrip ? tripIdx + 1 : 2}`), true);
  route();
  heroCycle();
  loadCredits();
})();
