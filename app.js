var f=["c1-helpers.js","c2-format.js","c3-plan.js","c4-render.js","c5-form.js","c6-save.js","c7-boot.js"];
function fail(){var e=document.getElementById("error");if(e){e.textContent="تعذّر تحميل التطبيق. جرّب تحديث الصفحة.";e.hidden=false;}}
var l=document.createElement("link");l.rel="stylesheet";l.href="fix.css";document.head.appendChild(l);
var a=document.querySelector('link[rel="apple-touch-icon"]');if(a)a.remove();
(function n(i){if(i>=f.length)return;var s=document.createElement("script");s.src=f[i];s.onload=function(){n(i+1)};s.onerror=fail;document.body.appendChild(s);})(0);
