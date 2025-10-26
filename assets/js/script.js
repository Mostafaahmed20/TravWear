'use strict';
// Select the button by its class








/**
 * navbar toggle
 */









const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const navElemArr = [navOpenBtn, navCloseBtn, overlay];

const navToggleEvent = function (elem) {
  for (let i = 0; i < elem.length; i++) {
    elem[i].addEventListener("click", function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    });
  }
}

navToggleEvent(navElemArr);
navToggleEvent(navLinks);



/**
 * header sticky & go to top
 */

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {

  if (window.scrollY >= 200) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }

});

var inquireBtn = document.getElementById("inquire-btn");
if (inquireBtn) {
  inquireBtn.addEventListener("click", function() {
  // Get form data
  var destination = document.getElementById("destination").value;
  var hotel = document.getElementById("hotel").value;
  var people = document.getElementById("people").value;
  var checkin = document.getElementById("checkin").value;
  var checkout = document.getElementById("checkout").value;

  // Construct WhatsApp message text
  var message = "Destination: " + destination + "\n";
  message += "Hotel Name: " + hotel + "\n";
  message += "Pax Number: " + people + "\n";
  message += "Checkin Date: " + checkin + "\n";
  message += "Checkout Date: " + checkout;

  // Construct WhatsApp message URL
  var whatsappURL = "https://api.whatsapp.com/send?phone=201101065965&text=" + encodeURIComponent(message);

  // Open WhatsApp in a new tab
  window.open(whatsappURL, '_blank');
  });
}



var btnPrimary = document.getElementById("btn-primary");
if (btnPrimary) {
  btnPrimary.addEventListener("click", function() {
    
    // Construct WhatsApp message text
    var message = "السلام عليكم محتاج احجز ";

    // Construct WhatsApp message URL
    var whatsappURL = "https://api.whatsapp.com/send?phone=201101065965&text=" + encodeURIComponent(message);

    // Open WhatsApp in a new tab
    window.open(whatsappURL, '_blank');
  });
}








document.addEventListener("DOMContentLoaded", function() {
  // Select the package card container
  var packageCard = document.querySelector(".package-card");

  if (packageCard) {
    // Attach click event listener to the package card container
    packageCard.addEventListener("click", function(event) {
    // Check if the click target is the "احجز الآن" button
    if (event.target.classList.contains("btn-secondary")) {
      // Get package details
      var packageName = this.querySelector(".card-title").textContent;
      var packageDuration = this.querySelector(".card-meta-list .text").textContent;
      var packagePeople = this.querySelectorAll(".card-meta-list .text")[1].textContent;
      var packageLocation = this.querySelectorAll(".card-meta-list .text")[2].textContent;
      var packagePrice = this.querySelector(".price").textContent;

      // Construct WhatsApp message text
      var message = "Package: " + packageName + "\n";
      message += "Duration: " + packageDuration + "\n";
      message += "People: " + packagePeople + "\n";
      message += "Location: " + packageLocation + "\n";
      message += "Price: " + packagePrice;

      // Construct WhatsApp message URL
      var whatsappURL = "https://api.whatsapp.com/send?phone=201101065965&text=" + encodeURIComponent(message);

      // Redirect to WhatsApp
      window.location.href = whatsappURL;
    }
    });
  }
});



document.addEventListener("DOMContentLoaded", function() {
  // Select the Madinah package card container
  var madinahPackageCard = document.querySelector(".card2");

  if (madinahPackageCard) {
    // Attach click event listener to the "احجزالان" button inside the Madinah package card
    madinahPackageCard.querySelector(".btn-secondary").addEventListener("click", function() {
    // Get package details
    var packageName = madinahPackageCard.querySelector(".card-title").textContent.trim();
    var packageDuration = madinahPackageCard.querySelector(".card-meta-list .text").textContent.trim();
    var packagePeople = madinahPackageCard.querySelectorAll(".card-meta-list .text")[1].textContent.trim();
    var packageLocation = madinahPackageCard.querySelectorAll(".card-meta-list .text")[2].textContent.trim();
    var packagePrice = madinahPackageCard.querySelector(".price").textContent.trim();

    // Construct WhatsApp message text
    var message = "Package: " + packageName + "\n";
    message += "Duration: " + packageDuration + "\n";
    message += "People: " + packagePeople + "\n";
    message += "Location: " + packageLocation + "\n";
    message += "Price: " + packagePrice;

    // Construct WhatsApp message URL
    var whatsappURL = "https://api.whatsapp.com/send?phone=201101065965&text=" + encodeURIComponent(message);

    // Redirect to WhatsApp
    window.location.href = whatsappURL;
    });
  }
});


document.addEventListener("DOMContentLoaded", function() {
  // Select the Jeddah package card container
  var jeddahPackageCard = document.querySelector(".card3");

  if (jeddahPackageCard) {
    // Attach click event listener to the "احجزالان" button inside the Jeddah package card
    jeddahPackageCard.querySelector(".btn-secondary").addEventListener("click", function() {
    // Get package details
    var packageName = jeddahPackageCard.querySelector(".card-title").textContent.trim();
    var packageDuration = jeddahPackageCard.querySelector(".card-meta-list .text").textContent.trim();
    var packagePeople = jeddahPackageCard.querySelectorAll(".card-meta-list .text")[1].textContent.trim();
    var packageLocation = jeddahPackageCard.querySelectorAll(".card-meta-list .text")[2].textContent.trim();
    var packagePrice = jeddahPackageCard.querySelector(".price").textContent.trim();

    // Construct WhatsApp message text
    var message = "Package: " + packageName + "\n";
    message += "Duration: " + packageDuration + "\n";
    message += "People: " + packagePeople + "\n";
    message += "Location: " + packageLocation + "\n";
    message += "Price: " + packagePrice;

    // Construct WhatsApp message URL
    var whatsappURL = "https://api.whatsapp.com/send?phone=201101065965&text=" + encodeURIComponent(message);

    // Redirect to WhatsApp
    window.location.href = whatsappURL;
    });
  }
});

