// function togglePasswordVisibility() {
//     const passwordInput = document.getElementById('password');
//     const eyeIcon = document.getElementById('eyeIcon');

//     if (passwordInput.type === 'password') {
//         passwordInput.type = 'text'; // Show password
//         eyeIcon.classList.remove('fa-eye'); // Change icon
//         eyeIcon.classList.add('fa-eye-slash'); // Eye slash icon
//     } else {
//         passwordInput.type = 'password'; // Hide password
//         eyeIcon.classList.remove('fa-eye-slash'); // Restore icon
//         eyeIcon.classList.add('fa-eye');
//     }
// }



document.getElementById('button').addEventListener('click', function() {
  window.location.href = 'explore.html';  // Redirect to explore page
});
 
// Redirect to Street Food Page
document.getElementById("streetFoodBox").onclick = function() {
    window.location.href = "street-food.html";  // Replace with your page URL
  };

  // Redirect to Restaurant Page
  document.getElementById("restaurantBox").onclick = function() {
    window.location.href = "restaurant-food.html";  // Replace with your page URL
  };
    // Mapping categories to specific page URLs
const categoryPages = {
  "Chinese": "chinese.html",
  "Italian": "italian.html",
  "South Indian": "south-indian.html",
  "Punjabi": "punjabi.html",
  "Gujarati": "gujarati.html",
  "Continental": "continental.html"
};

// Select all food buttons
const foodButtons = document.querySelectorAll('.food-btn');

// Add click event listeners to each button
foodButtons.forEach((button) => {
  button.addEventListener('click', () => {
      const category = button.getAttribute('data-category');
      
      // Check if the category exists in the mapping
      if (categoryPages[category]) {
          window.location.href = categoryPages[category];
      } else {
          alert("Page not found for this category!");
      }
  });
});

// Simulate user authentication
// const loginForm = document.getElementById('loginForm');
// const loginOverlay = document.getElementById('loginOverlay');
// const websiteContent = document.getElementById('websiteContent');

// // Dummy login data (replace with real authentication later)
// const validUsername = "admin";
// const validPassword = "password123";

// loginForm.addEventListener('submit', function (e) {
//     e.preventDefault();

//     const username = document.getElementById('username').value;
//     const password = document.getElementById('password').value;

//     // Simple authentication check
//     if (username === validUsername && password === validPassword) {
//         // Hide login overlay and show website content
//         loginOverlay.style.display = 'none';
//         websiteContent.style.display = 'block';
//         alert("Login Successful!");
//     } else {
//         alert("Invalid Username or Password.");
//     }
// });


document.addEventListener("DOMContentLoaded", function () {
  // Selecting all action buttons
  const viewBtn = document.querySelector(".view-btn");
  const menuBtn = document.querySelector(".menu-btn");
  const bookBtn = document.querySelector(".book-btn");
  const deliveryBtn = document.querySelector(".delivery-btn");

  // Adding click event listeners to buttons
  viewBtn.addEventListener("click", function () {
      alert("Viewing restaurant details...");
      // Add actual functionality here
  });

  menuBtn.addEventListener("click", function () {
      alert("Opening restaurant menu...");
      // Add functionality to display menu
  });

  bookBtn.addEventListener("click", function () {
      alert("Redirecting to table booking...");
      // Redirect to the booking page or open a booking modal
  });

  deliveryBtn.addEventListener("click", function () {
      alert("Opening online delivery options...");
      // Redirect to an online food delivery platform or open a delivery modal
  });
});
