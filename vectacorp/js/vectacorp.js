$(function () {
  var navTooltips = {
    "Home": "Start at the Vecta Corp. overview.",
    "About Us": "Meet the team and learn our story.",
    "Solutions": "Explore the Vecta Corp. vSolutions suite.",
    "Support": "Find answers and technical resources.",
    "Contact Us": "Connect with a Vecta Corp. specialist."
  };

  $("#responsive-menu").mobileMenu();

  // Add native HTML title attributes for tooltips
  // This ensures tooltips work without interfering with link clicks
  $("#responsive-menu a").each(function () {
    var label = $(this).text().trim();
    if (navTooltips[label]) {
      $(this).attr("title", navTooltips[label]);
    }
  });

  if ($("body").hasClass("page-home")) {
    $("#home-solutions-tabs").tabs();
    $("#home-testimonials-accordion").accordion({
      heightStyle: "content",
      collapsible: true
    });
  }

  if ($("body").hasClass("page-about")) {
    var $managementTabs = $("#management-tabs");
    if ($managementTabs.length) {
      $managementTabs.tabs();
      $managementTabs
        .find(".ui-tabs-nav li")
        .removeClass("ui-corner-top")
        .addClass("ui-corner-left");
    }

    $("#hq-prev, #hq-next").button();
  }

  if ($("body").hasClass("page-solutions")) {
    var $quickNav = $("#quick-nav");
    if ($quickNav.length) {
      if ($.fn.sticky) {
        $quickNav.sticky({ topSpacing: 20 });
      }

      $quickNav.find("a").each(function () {
        $(this).button().css({ display: "block", width: "100%" });
      });

      $quickNav.on("click", "a", function (event) {
        var targetId = $(this).attr("href");
        var $target = $(targetId);
        if ($target.length) {
          event.preventDefault();
          $("html, body").animate(
            { scrollTop: $target.offset().top - 10 },
            600
          );
          $quickNav.find("a").removeClass("active-link");
          $(this).addClass("active-link");
        }
      });
    }

    if (typeof $().UItoTop === "function") {
      $().UItoTop({
        text: "Back to Top",
        easingType: "easeOutQuart"
      });
    }
  }

  if ($("body").hasClass("page-contact")) {
    var $form = $("#contact-form");
    if ($form.length) {
      $form
        .find("input[type='checkbox'], input[type='radio']")
        .checkboxradio();

      $("#product-options, #infrastructure-options").controlgroup({
        direction: "vertical"
      });

      $("#companysize").selectmenu({ width: "100%" });
      $("#submit-button").button({
        icon: "ui-icon-mail-closed"
      });
    }
  }
});

