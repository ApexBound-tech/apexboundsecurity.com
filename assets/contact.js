(function () {
  var form = document.getElementById("lead-form");
  var result = document.getElementById("form-result");
  var button = form.querySelector('button[type="submit"]');
  var to = "Gregory@apexboundsecurity.com";
  var value = function (id) { return document.getElementById(id).value.trim(); };

  function show(text) { result.textContent = text; result.classList.add("show"); }

  // Used when no form service is connected, or when sending fails: nothing the visitor typed is lost.
  function offerCopy(intro, message) {
    show(intro);
    var box = document.createElement("textarea");
    box.readOnly = true; box.value = message; box.setAttribute("aria-label", "Your message");
    var copy = document.createElement("button");
    copy.type = "button"; copy.className = "btn btn-ghost"; copy.textContent = "Copy message";
    copy.addEventListener("click", function () {
      box.select();
      navigator.clipboard.writeText(message).then(function () { copy.textContent = "Copied"; },
        function () { copy.textContent = "Press Ctrl+C to copy"; });
    });
    var mail = document.createElement("a");
    mail.className = "btn btn-primary"; mail.textContent = "Open in my email app";
    mail.href = "mailto:" + to + "?subject=" + encodeURIComponent("Scoping request") + "&body=" + encodeURIComponent(message);
    var row = document.createElement("div");
    row.className = "btn-row"; row.style.marginTop = "0"; row.append(copy, mail);
    result.append(box, row);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (value("f-web")) return;
    var email = value("f-email"), text = value("f-msg");
    if (!document.getElementById("f-email").checkValidity() || !text) {
      show("Please add a valid work email and a short message."); return;
    }
    var message = "Name: " + value("f-name") + "\nWork email: " + email + "\n\n" + text;
    var endpoint = form.dataset.endpoint;
    if (!endpoint) { offerCopy("Not sent yet. Please email this message to " + to + ":", message); return; }
    button.disabled = true;
    fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); show("Sent. I will reply to " + email + "."); })
      .catch(function () { offerCopy("That did not send. Please email this message to " + to + ":", message); })
      .finally(function () { button.disabled = false; });
  });
})();
