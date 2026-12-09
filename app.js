/* تقسيط — حاسبة خطة سداد. كود أصلي، يعمل بالكامل على الجهاز. */
(function () {
  "use strict";

  var AR = "٠١٢٣٤٥٦٧٨٩";
  var MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

  function arDigits(v) {
    return String(v).replace(/[0-9]/g, function (d) { return AR[Number(d)]; });
  }
  /* يقبل أرقام عربية-هندية وفارسية ولاتينية، ويرجّع نص لاتيني للقراءة */
  function toLatinDigits(s) {
    return String(s)
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); });
  }
  function parseNumber(s) {
    var t = toLatinDigits(s).replace(/[٬,\s]/g, "").replace(/٫/g, ".").replace(/[^\d.]/g, "");
    if (!t) return NaN;
    var n = Number(t);
    return isFinite(n) ? n : NaN;
  }
  /* ١٢٣٤٥٦٫٧ → ١٢٬٣٤٥٫٦٧ مع فاصل عشري عربي */
  function money(n) {
    var neg = n < 0;
    var v = Math.round(Math.abs(n) * 100) / 100;
    var parts = v.toFixed(2).split(".");
    var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
    var frac = parts[1] === "00" ? "" : "٫" + arDigits(parts[1]);
    return (neg ? "−" : "") + arDigits(whole) + frac;
  }
  /* يقبل ٣١/١٢/٢٠٢٦ أو 31-12-2026 أو 31122026 (٨ أرقام متصلة) */
  function parseDate(raw) {
    var t = toLatinDigits(raw).trim();
    if (!t) return null;
    var m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
    var ymd = t.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})$/);
    var d, mo, y;
    if (ymd) { y = +ymd[1]; mo = +ymd[2]; d = +ymd[3]; }
    else if (m) { d = +m[1]; mo = +m[2]; y = +m[3]; }
    else if (/^\d{8}$/.test(t)) { d = +t.slice(0, 2); mo = +t.slice(2, 4); y = +t.slice(4); }
    else return null;
    var dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    if (y < 2000 || y > 2100) return null;
    return dt;
  }
  /* صيغة العدد مع كلمة شهر حسب قواعد الجمع العربي */
  function monthsLabel(n) {
    if (n === 1) return "شهر واحد";
    if (n === 2) return "شهرين";
    if (n >= 3 && n <= 10) return arDigits(n) + " شهور";
    return arDigits(n) + " شهرًا";
  }
  function fmtDate(dt) {
    return arDigits(dt.getDate()) + " " + MONTHS[dt.getMonth()] + " " + arDigits(dt.getFullYear());
  }
  function addMonths(dt, n) {
    var d = new Date(dt.getTime());
    var day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + n);
    var last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, last));
    return d;
  }

  var $ = function (id) { return document.getElementById(id); };
  var lastPlan = null;

  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  function showError(msg) {
    var e = $("error");
    if (!msg) { e.hidden = true; e.textContent = ""; return; }
    e.hidden = false;
    e.textContent = msg;
  }

  function buildPlan(amount, down, months, firstDate) {
    var financed = Math.round((amount - down) * 100) / 100;
    var base = Math.floor((financed / months) * 100) / 100;
    var rows = [];
    var remaining = financed;
    for (var i = 1; i <= months; i++) {
      var pay = i === months ? Math.round(remaining * 100) / 100 : base;
      remaining = Math.round((remaining - pay) * 100) / 100;
      rows.push({ n: i, date: addMonths(firstDate, i - 1), pay: pay, left: remaining });
    }
    return { amount: amount, down: down, months: months, first: firstDate, financed: financed, rows: rows };
  }

  function render(plan) {
    lastPlan = plan;
    $("perMonth").textContent = money(plan.rows[0].pay) + " ج.م";
    $("financed").textContent = money(plan.financed) + " ج.م";
    var lastRow = plan.rows[plan.rows.length - 1];
    $("lastAmount").textContent = money(lastRow.pay) + " ج.م";
        var tbody = $("table").querySelector("tbody");
        tbody.innerHTML = "";
        plan.rows.forEach(function (r, i) {
                var tr = document.createElement("tr");
                if (i === plan.rows.length - 1) tr.className = "last";
                tr.innerHTML = "<td>" + arDigits(r.n) + "</td><td>" + fmtDate(r.date) + "</td><td>" +
                          money(r.pay) + "</td><td>" + money(r.left) + "</td>";
                tbody.appendChild(tr);
        });
        $("result").hidden = false;
        $("result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

   function planText(plan) {
         var lines = ["خطة سداد — تقسيط", "المبلغ: " + money(plan.amount) + " ج.م"];
         if (p
