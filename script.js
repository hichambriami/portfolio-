$(document).ready(function () {
  // Typing animation
  (function ($) {
    $.fn.writeText = function (content) {
      var contentArray = content.split(""),
          current = 0,
          elem = this;

      var timer = setInterval(function () {
        if (current < contentArray.length) {
          elem.text(elem.text() + contentArray[current++]);
        } else {
          clearInterval(timer);
        }
      }, 80);

      return this;
    };
  })(jQuery);

  $("#holder").writeText("IT Operations Specialist");

  // WOW.js
  new WOW().init();

  // Mobile navigation
  $(".fa-bars").click(function () {
    $(".nav-screen").animate({ right: "0px" }, 200);
    $("body").animate({ right: "285px" }, 200);
  });

  $(".fa-times").click(function () {
    $(".nav-screen").animate({ right: "-285px" }, 200);
    $("body").animate({ right: "0px" }, 200);
  });

  $(".nav-links a").click(function () {
    $(".nav-screen").animate({ right: "-285px" }, 500);
    $("body").animate({ right: "0px" }, 500);
  });


  // Animated statistics counters
  function animateCounters() {
    $(".counter").each(function () {
      var el = $(this);
      var target = parseInt(el.attr("data-target"), 10);
      if (el.data("done")) return;
      el.data("done", true);

      $({ countNum: 0 }).animate(
        { countNum: target },
        {
          duration: 1200,
          easing: "swing",
          step: function () {
            el.text(Math.floor(this.countNum) + "+");
          },
          complete: function () {
            el.text(target + "+");
          }
        }
      );
    });
  }

  // FullPage.js
  $("#fullpage").fullpage({
    scrollBar: true,
    responsiveWidth: 400,
    navigation: true,
    navigationTooltips: ["home", "about", "portfolio", "experience", "operations", "payments", "opportunity", "contact", "connect"],
    anchors: ["home", "about", "portfolio", "experience", "operations", "payments", "opportunity", "contact", "connect"],
    menu: "#myMenu",
    fitToSection: false,

    afterLoad: function (anchorLink, index) {
      if (index === 1) {
        $(".fa-chevron-down").css("opacity", "1");
        $(".header-links a").css("color", "white");
        $(".header-links").css("background-color", "transparent");
      } else {
        $(".header-links a").css("color", "black");
        $(".header-links").css("background-color", "white");
      }

      if (index === 5) {
        animateCounters();
      }

      if (index === 2) {
        // Keep skills animation on the About section

        $(".skillbar").each(function () {
          $(this).find(".skillbar-bar").animate(
            { width: $(this).attr("data-percent") },
            2500
          );
        });
      }
    }
  });

  // Move down one section
  $(document).on("click", "#moveDown", function () {
    $.fn.fullpage.moveSectionDown();
  });

  // Contact form
  var form = $("#ajax-contact");
  var formMessages = $("#form-messages");

  form.submit(function (e) {
    e.preventDefault();

    $.ajax({
      type: "POST",
      url: form.attr("action"),
      data: form.serialize()
    })
    .done(function (response) {
      formMessages.removeClass("error").addClass("success").text(response);
      $("#name").val("");
      $("#email").val("");
      $("#message").val("");
    })
    .fail(function (data) {
      formMessages.removeClass("success").addClass("error");

      if (data.responseText !== "") {
        formMessages.text(data.responseText);
      } else {
        formMessages.text(
          "Oops! An error occurred and your message could not be sent."
        );
      }
    });
  });
});
