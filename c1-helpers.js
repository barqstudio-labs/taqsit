(function(){var T=window.TQ||(window.TQ={});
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
T.arDigits=arDigits;T.toLatinDigits=toLatinDigits;T.parseNumber=parseNumber;T.MONTHS=MONTHS;})();
