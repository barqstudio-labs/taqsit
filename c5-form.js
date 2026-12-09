(function(){var T=window.TQ||(window.TQ={});var $=T.$;var parseNumber=T.parseNumber;var parseDate=T.parseDate;
function readForm() {
    var amount = parseNumber($("amount").value);
    var down = $("down").value.trim() ? parseNumber($("down").value) : 0;
    var months = parseNumber($("months").value);
    var rawDate = $("first").value.trim();
    var first = rawDate ? parseDate(rawDate) : null;
    if (!isFinite(amount) || amount <= 0) return { err: "اكتب المبلغ الإجمالي بالأرقام." };
    if (!isFinite(down) || down < 0) return { err: "المقدم لازم يكون رقمًا صحيحًا أو سيبه فاضي." };
    if (down >= amount) return { err: "المقدم لازم يكون أقل من المبلغ الإجمالي." };
    if (!isFinite(months) || months < 1 || months > 120 || months % 1 !== 0) return { err: "عدد الشهور من ١ إلى ١٢٠." };
    if (!rawDate) return { err: "تاريخ أول قسط مطلوب — مثال: ٣١/١٢/٢٠٢٦." };
    if (!first) return { err: "التاريخ مش صالح — اكتبه زي ٣١/١٢/٢٠٢٦." };
    return { amount: amount, down: down, months: months, first: first };
  }
T.readForm=readForm;})();
