$(function () {
  // Update the copyright year on every page.
  $(".year").text(new Date().getFullYear());

  // Responsive navigation menu.
  $(".menu-toggle").on("click", function () {
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isExpanded));
    $(".nav-links").toggleClass("open");
  });

  // Print buttons allow the user to print or save a page as PDF.
  $("#printResume, #printBio").on("click", function () {
    window.print();
  });

  // Basic client-side form validation using jQuery.
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const subject = $("#subject").val().trim();
    const message = $("#message").val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const $status = $("#formMessage");

    if (!name || !email || !subject || !message) {
      $status.removeClass("success").addClass("error").text("Please fill in all fields.");
    } else if (!emailPattern.test(email)) {
      $status.removeClass("success").addClass("error").text("Please enter a valid email address.");
    } else {
      $status.removeClass("error").addClass("success").text("All fields are valid. This demo form does not send messages.");
      this.reset();
    }
  });
});
