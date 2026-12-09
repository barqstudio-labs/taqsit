(function(){var T=window.TQ||(window.TQ={});var $=T.$;var money=T.money;var arDigits=T.arDigits;var fmtDate=T.fmtDate;var buildPlan=T.buildPlan;var monthsLabel=T.monthsLabel;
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
    var box = $("result").getBoundingClientRect();
    window.scrollTo({ top: box.top + window.pageYOffset - 12, left: 0, behavior: "smooth" });
  }

  function planText(plan) {
    var lines = ["خطة سداد — تقسيط", "المبلغ: " + money(plan.amount) + " ج.م"];
    if (plan.down > 0) lines.push("المقدم: " + money(plan.down) + " ج.م");
    lines.push("المقسّط: " + money(plan.financed) + " ج.م على " + monthsLabel(plan.months));
    lines.push("");
    plan.rows.forEach(function (r) {
      lines.push(arDigits(r.n) + ") " + fmtDate(r.date) + " — " + money(r.pay) + " ج.م — المتبقي " + money(r.left));
    });
    return lines.join("\n");
  }
T.render=render;T.planText=planText;})();
