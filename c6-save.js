(function(){var T=window.TQ||(window.TQ={});var $=T.$;var money=T.money;var arDigits=T.arDigits;var monthsLabel=T.monthsLabel;var fmtDate=T.fmtDate;
function storageKey() { return "taqsit.plans.v1"; }
  function loadPlans() {
    try { return JSON.parse(localStorage.getItem(storageKey()) || "[]"); } catch (e) { return []; }
  }
  function savePlans(list) {
    try { localStorage.setItem(storageKey(), JSON.stringify(list)); } catch (e) {}
  }
  function renderSaved() {
    var list = loadPlans();
    var card = $("savedCard");
    var ul = $("saved");
    ul.innerHTML = "";
    if (!list.length) { card.hidden = true; return; }
    card.hidden = false;
    list.forEach(function (p, idx) {
      var li = document.createElement("li");
      li.className = "saved-item";
      var left = document.createElement("div");
      left.innerHTML = "<strong>" + money(p.financed) + " ج.م على " + monthsLabel(p.months) + "</strong>" +
        "<small>القسط " + money(p.rows[0].pay) + " ج.م — أول قسط " + fmtDate(new Date(p.first)) + "</small>";
      var del = document.createElement("button");
      del.className = "icon-btn";
      del.type = "button";
      del.setAttribute("aria-label", "حذف الخطة");
      del.textContent = "✕";
      del.addEventListener("click", function () {
        var arr = loadPlans(); arr.splice(idx, 1); savePlans(arr); renderSaved(); T.toast("اتحذفت الخطة");
      });
      li.appendChild(left); li.appendChild(del);
      ul.appendChild(li);
    });
  }
T.renderSaved=renderSaved;T.loadPlans=loadPlans;T.savePlans=savePlans;})();
