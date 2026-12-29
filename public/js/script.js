// Starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict';

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation');

  // Loop over them and prevent submission
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      'submit',
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add('was-validated');
      },
      false
    );
  });
})();

// Airbnb Navbar Behavior:
// - Home page (/ ya /listings): bada navbar, scroll karne par chhota (shrink)
// - Baaki saare pages: hamesha chhota (compact) navbar
const mainNavbar = document.getElementById("mainNavbar");

if (mainNavbar) {
  const path = window.location.pathname;
  const isHomePage = path === "/" || path === "/listings" || path === "/listings/";

  if (isHomePage) {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        mainNavbar.classList.add("scrolled");
      } else {
        mainNavbar.classList.remove("scrolled");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
  } else {
    mainNavbar.classList.add("scrolled");
  }
}