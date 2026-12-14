const PHONE = "2001011125457"; // حط رقمك

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  if (!form) {
    alert("الفورم مش موجود في الصفحة اللي مفتوحة");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const msg = document.getElementById("msg").value;
    const text = encodeURIComponent("أنا " + name + "\n" + msg);
    window.open("https://wa.me/" + PHONE + "?text=" + text, "_blank");
  });
});