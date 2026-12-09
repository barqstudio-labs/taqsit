(function(){var T=window.TQ||(window.TQ={});var arDigits=T.arDigits;var toLatinDigits=T.toLatinDigits;var MONTHS=T.MONTHS;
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
T.money=money;T.monthsLabel=monthsLabel;T.fmtDate=fmtDate;T.addMonths=addMonths;T.parseDate=parseDate;})();
