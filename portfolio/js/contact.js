/* =========================================================
   contact.js
   Client-side validation for the Contact page form.
   Demonstrates: event handling, DOM manipulation,
   form validation, dynamic content updates.
   ========================================================= */

(function () {
  var form = document.getElementById("contactForm");
  if (!form) return; // not on the contact page

  var fields = {
    name: document.getElementById("cName"),
    email: document.getElementById("cEmail"),
    phone: document.getElementById("cPhone"),
    message: document.getElementById("cMessage")
  };
  var successBanner = document.getElementById("successBanner");

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_DIGITS_PATTERN = /^\d+$/;

  // Each validator returns an error string, or "" when the value is fine.
  var validators = {
    name: function (value) {
      if (!value.trim()) return "Please enter your name.";
      return "";
    },
    email: function (value) {
      if (!value.trim()) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(value.trim())) return "That doesn't look like a valid email address.";
      return "";
    },
    phone: function (value) {
      if (!value.trim()) return "Please enter your phone number.";
      if (!PHONE_DIGITS_PATTERN.test(value.trim())) return "Phone number should contain digits only, no spaces or symbols.";
      return "";
    },
    message: function (value) {
      if (!value.trim()) return "Please add a short message.";
      return "";
    }
  };

  function showError(key, message) {
    var fieldWrap = fields[key].closest(".field");
    var errorEl = fieldWrap.querySelector(".error-msg");
    if (message) {
      fieldWrap.classList.add("invalid");
      errorEl.textContent = message;
    } else {
      fieldWrap.classList.remove("invalid");
      errorEl.textContent = "";
    }
  }

  function validateField(key) {
    var message = validators[key](fields[key].value);
    showError(key, message);
    return message === "";
  }

  // Validate as the person leaves each field, so mistakes are
  // caught before they even reach the submit button.
  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener("blur", function () { validateField(key); });
    fields[key].addEventListener("input", function () {
      var fieldWrap = fields[key].closest(".field");
      if (fieldWrap.classList.contains("invalid")) validateField(key);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var allValid = Object.keys(fields)
      .map(validateField)
      .every(Boolean);

    if (!allValid) {
      var firstInvalid = form.querySelector(".field.invalid input, .field.invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      successBanner.classList.remove("show");
      return;
    }

    // No backend is wired up here — this is a front-end template.
    // In production this is where you'd send the data with fetch().
    successBanner.textContent = "Thanks, " + fields.name.value.trim().split(" ")[0] + " — your message looks good and is ready to send.";
    successBanner.classList.add("show");
    form.reset();
    Object.keys(fields).forEach(function (key) { showError(key, ""); });
  });
})();
