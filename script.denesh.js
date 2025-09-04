// Smooth scrolling for navigation links

document.querySelectorAll('header .nav-links a').forEach(link => {

  link.addEventListener('click', function(e) {

    e.preventDefault();

    const targetId = this.getAttribute('href').substring(1);

    const targetSection = document.getElementById(targetId);

    if (targetSection) {

      window.scrollTo({

        top: targetSection.offsetTop - 60, // offset for sticky header

        behavior: "smooth"

      });

    }

  });

});

// Form validation

const form = document.querySelector(".contact form");

if (form) {

  form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();

    const email = form.querySelector("input[type='email']").value.trim();

    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {

      alert("Please fill in all fields before submitting.");

      return;

    }

    if (!validateEmail(email)) {

      alert("Please enter a valid email address.");

      return;

    }

    // If all is good

    alert("Thank you for contacting me, " + name + "! I will get back to you soon.");

    form.reset(); // clear the form

  });

}

// Email validation function

function validateEmail(email) {

  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return re.test(String(email).toLowerCase());

}

// "Hire Me" button scrolls to contact section

const hireBtn = document.querySelector(".hero .btn");

if (hireBtn) {

  hireBtn.addEventListener("click", () => {

    const contactSection = document.getElementById("contact");

    if (contactSection) {

      window.scrollTo({

        top: contactSection.offsetTop - 60,

        behavior: "smooth"

      });

    }

  });

}