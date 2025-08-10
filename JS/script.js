// console.log("JavaScript loaded!");

document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");

    // Hardcoded credentials
    const correctEmail = "test@example.com";
    const correctPassword = "123456";

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent default form submission
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // Check if inputs are empty
        if (email === "" || password === "") {
            Swal.fire({
                icon: "warning",
                title: "Missing Fields",
                text: "Please fill in both email and password.",
                confirmButtonColor: "#3085d6"
            });
            return;
        }

        // Check credentials
        if (email === correctEmail && password === correctPassword) {
            Swal.fire({
                icon: "success",
                title: "Login Successful",
                text: "Redirecting to Home page...",
                showConfirmButton: false,
                timer: 2000
            }).then(() => {
                // Redirect to home page
                window.location.href = "home.html";
            });
        } else {
            Swal.fire({
                icon: "error",
                title: "Login Failed",
                text: "Incorrect email or password.",
                confirmButtonColor: "#d33"
            });
        }
    });
});
