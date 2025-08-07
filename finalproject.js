// Dark mode toggle
const switchEl = document.getElementById("darkModeSwitch");
const applyTheme = (theme) => {
  if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
};

// Load saved preference
const saved = localStorage.getItem("theme");
if (saved === "dark") {
  switchEl.checked = true;
  applyTheme("dark");
}

// Toggle listener
switchEl.addEventListener("change", () => {
  if (switchEl.checked) {
    applyTheme("dark");
    localStorage.setItem("theme", "dark");
  } else {
    applyTheme("light");
    localStorage.setItem("theme", "light");
  }
});

// Counter logic
let count = 0;
const counterEl = document.getElementById("counter");
document.getElementById("increment").addEventListener("click", () => {
  count++;
  counterEl.textContent = count;
});
document.getElementById("decrement").addEventListener("click", () => {
  count--;
  counterEl.textContent = count;
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Check empty fields before submitting forms
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", function(e) {
    const inputs = form.querySelectorAll("input, textarea");
    let emptyFound = false;
    inputs.forEach(input => {
      if (input.value.trim() === "") {
        emptyFound = true;
      }
    });
    if (emptyFound) {
      e.preventDefault();
      alert("من فضلك املأ جميع الحقول قبل الإرسال.");
    }
  });
});
