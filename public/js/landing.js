/* Bolster AI — campaign landing page
   - Captures UTM / referrer data into hidden fields
   - "Include in my demo" links pre-select workflows (also ?interest=slug,slug)
   - Validates the demo form and submits it to /api/leads
*/
(function () {
  "use strict";

  var form = document.getElementById("demo-form");
  if (!form) return;

  var success = document.getElementById("form-success");
  var statusEl = form.querySelector(".form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn.getAttribute("data-label") || submitBtn.textContent;
  var params = new URLSearchParams(window.location.search);

  /* ---------- Campaign tracking ---------- */
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (key) {
    var input = form.elements[key];
    if (input && params.get(key)) input.value = params.get(key);
  });
  form.elements.landing_page.value = window.location.href.split("#")[0];
  form.elements.referrer.value = document.referrer || "";

  /* ---------- Pre-select workflows ---------- */
  function selectInterest(key) {
    var box = form.querySelector('input[name="interests"][data-key="' + key.replace(/[^a-z0-9-]/g, "") + '"]');
    if (box) box.checked = true;
  }

  (params.get("interest") || "").split(",").forEach(function (k) {
    if (k) selectInterest(k.trim().toLowerCase());
  });

  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      selectInterest(link.getAttribute("data-service"));
    });
  });

  /* ---------- Validation ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function messageFor(input) {
    if (input.type === "checkbox") return input.checked ? "" : "Please confirm so we can contact you.";
    var v = input.value.trim();
    if (!v) return input.tagName === "SELECT" ? "Please select an option." : "This field is required.";
    if (input.type === "email" && !EMAIL_RE.test(v)) return "Please enter a valid email address.";
    if (input.type === "tel" && v.replace(/\D/g, "").length < 7) return "Please enter a valid phone number.";
    return "";
  }

  function setFieldError(input, msg) {
    var field = input.closest(".field");
    var errorEl = field && field.querySelector(".field-error");
    if (field) field.classList.toggle("has-error", !!msg);
    if (errorEl) errorEl.textContent = msg || "";
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  function validateField(input) {
    var msg = messageFor(input);
    setFieldError(input, msg);
    return !msg;
  }

  var required = Array.prototype.slice.call(form.querySelectorAll("[required]"));
  required.forEach(function (input) {
    input.addEventListener("blur", function () {
      if (input.value || input.closest(".field").classList.contains("has-error")) validateField(input);
    });
    input.addEventListener("change", function () {
      if (input.closest(".field").classList.contains("has-error")) validateField(input);
    });
  });

  /* ---------- Submission ---------- */
  function payload() {
    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled) return;
      if (el.type === "checkbox") {
        if (el.name === "interests") {
          data.interests = data.interests || [];
          if (el.checked) data.interests.push(el.value);
        } else {
          data[el.name] = el.checked ? el.value : "";
        }
      } else {
        data[el.name] = el.value;
      }
    });
    return data;
  }

  function setStatus(text, isError) {
    statusEl.textContent = text;
    statusEl.classList.toggle("is-error", !!isError);
  }

  function showSuccess() {
    form.hidden = true;
    success.hidden = false;
    success.focus();
  }

  function setBusy(busy) {
    submitBtn.disabled = busy;
    submitBtn.classList.toggle("is-loading", busy);
    submitBtn.setAttribute("aria-busy", busy ? "true" : "false");
    submitBtn.textContent = busy ? "Sending…" : submitLabel;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    setStatus("");

    var firstInvalid = null;
    required.forEach(function (input) {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      setStatus("Please complete the highlighted fields.", true);
      firstInvalid.focus();
      return;
    }

    setBusy(true);
    fetch(form.getAttribute("action"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload())
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          return { status: res.status, body: body };
        });
      })
      .then(function (r) {
        if (r.status >= 200 && r.status < 300 && r.body.ok) {
          showSuccess();
          return;
        }
        if (r.body && r.body.fields) {
          var first = null;
          Object.keys(r.body.fields).forEach(function (name) {
            var input = form.elements[name];
            if (input && input.nodeType === 1) {
              setFieldError(input, r.body.fields[name]);
              if (!first) first = input;
            }
          });
          if (first) first.focus();
        }
        setStatus((r.body && r.body.error) || "Something went wrong sending your request. Please try again.", true);
      })
      .catch(function () {
        setStatus("We couldn't send your request. Please check your connection and try again.", true);
      })
      .then(function () {
        setBusy(false);
      });
  });
})();
