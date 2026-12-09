(function(){var T=window.TQ||(window.TQ={});var $=T.$;var money=T.money;var arDigits=T.arDigits;var monthsLabel=T.monthsLabel;var parseNumber=T.parseNumber;var parseDate=T.parseDate;var readForm=T.readForm;var buildPlan=T.buildPlan;var render=T.render;var planText=T.planText;var renderSaved=T.renderSaved;var toast=T.toast;var showError=T.showError;var loadPlans=T.loadPlans;var savePlans=T.savePlans;
function boot(){
$("calc").addEventListener("click", function () {
var v = readForm();
if (v.err) { $("result").hidden = true; showError(v.err); return; }
showError("");
render(buildPlan(v.amount, v.down, v.months, v.first));
});
$("reset").addEventListener("click", function () {
["amount", "down", "months", "first"].forEach(function (id) { $(id).value = ""; });
showError("");
$("result").hidden = true;
});
$("copy").addEventListener("click", function () {
if (!lastPlan) return;
var text = planText(lastPlan);
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(text).then(function () { toast("اتنسخ الجدول"); },
function () { toast("المتصفح رفض النسخ"); });
} else { toast("النسخ مش متاح هنا"); }
});
$("save").addEventListener("click", function () {
if (!lastPlan) return;
var list = loadPlans();
list.unshift({
financed: lastPlan.financed, months: lastPlan.months,
first: lastPlan.first.toISOString(), rows: lastPlan.rows.map(function (r) { return { pay: r.pay }; })
});
savePlans(list.slice(0, 20));
renderSaved();
toast("اتحفظت الخطة");
});
var now = new Date();
$("first").placeholder = arDigits(now.getDate() + "/" + (now.getMonth() + 1) + "/" + now.getFullYear());
renderSaved();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
