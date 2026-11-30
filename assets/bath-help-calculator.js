/* Bath help cost comparison: paid bathing help vs a one-time bathroom quote the family already has.
   Uses only the numbers the visitor enters. Shows no company prices. */
(function () {
  "use strict";
  var f = document.getElementById("bhc");
  if (!f) return;
  var out = document.getElementById("bhc-out");
  function num(id, min, max) {
    var el = document.getElementById(id);
    var v = parseFloat(String(el.value).replace(/[^0-9.]/g, ""));
    if (isNaN(v) || v < min || v > max) return null;
    return v;
  }
  function money(v) {
    return "$" + Math.round(v).toLocaleString("en-US");
  }
  function say(html) { out.innerHTML = html; }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var rate = num("bhc-rate", 1, 500), hrs = num("bhc-hours", 0.5, 12),
        visits = num("bhc-visits", 1, 14), years = num("bhc-years", 1, 10);
    if (rate === null) { say("<p>Please enter an hourly rate between $1 and $500.</p>"); document.getElementById("bhc-rate").focus(); return; }
    if (hrs === null) { say("<p>Please enter hours per visit between 0.5 and 12.</p>"); document.getElementById("bhc-hours").focus(); return; }
    if (visits === null) { say("<p>Please enter visits per week between 1 and 14.</p>"); document.getElementById("bhc-visits").focus(); return; }
    if (years === null) { say("<p>Please enter a number of years between 1 and 10.</p>"); document.getElementById("bhc-years").focus(); return; }
    var weekly = rate * hrs * visits, yearly = weekly * 52, total = yearly * years;
    var q = document.getElementById("bhc-quote").value.trim();
    var quote = q ? parseFloat(q.replace(/[^0-9.]/g, "")) : NaN;
    var html = "<p><strong>Paid bathing help at these numbers:</strong> about " + money(weekly) + " a week, " +
      money(yearly) + " a year, and " + money(total) + " over " + years + (years === 1 ? " year" : " years") + ".</p>";
    if (!isNaN(quote) && quote > 0) {
      var months = quote / (yearly / 12);
      html += "<p><strong>Your written quote of " + money(quote) + "</strong> is about the same as " +
        (months < 1 ? "less than one month" : Math.round(months) + (Math.round(months) === 1 ? " month" : " months")) +
        " of paid bathing help at these numbers. That is a one-time cost; the help is ongoing.</p>";
    } else {
      html += "<p>Add a written quote for a bathroom change to compare. If you do not have one yet, call 1-888-779-2284 or use the form below for a free quote.</p>";
    }
    html += "<p class=\"fine\">This is not a recommendation. A bathroom change does not replace care a parent needs, and many families use both. Rates and needs vary, so check local agency rates.</p>";
    say(html);
  });
})();
