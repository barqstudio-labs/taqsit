(function(){var T=window.TQ||(window.TQ={});var money=T.money;var addMonths=T.addMonths;var fmtDate=T.fmtDate;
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
T.$=$;T.toast=toast;T.showError=showError;T.buildPlan=buildPlan;})();
