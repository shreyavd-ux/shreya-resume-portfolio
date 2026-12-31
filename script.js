$(function () {
  $("#print").on("click", function () { window.print(); });

  $("#msg").on("submit", function (e) {
    e.preventDefault();
    const name = this.elements["name"].value.trim();
    const email = this.elements["email"].value.trim();
    const text = this.elements["text"].value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !text) {
      $("#note").text("Enter your name, a valid email and a message.");
      return;
    }
    $("#note").text("Opening your email app.");
    location.href = "mailto:sshreyavd@gmail.com?subject=" +
      encodeURIComponent("Message from " + name) +
      "&body=" + encodeURIComponent(text + "\n\nReply to: " + email);
  });
});
