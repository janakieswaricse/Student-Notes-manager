// ========================================
// LOGIN
// ========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        // Stop page refresh / URL parameters
        event.preventDefault();


        const username =
            document.getElementById("username")
                .value
                .trim();

        const password =
            document.getElementById("password")
                .value;


        const loginMessage =
            document.getElementById("loginMessage");


        // Check empty fields

        if (
            username === "" ||
            password === ""
        ) {

            loginMessage.textContent =
                "Please enter username and password.";

            loginMessage.style.color = "red";

            return;
        }


        // Get registered users

        const users =
            JSON.parse(
                localStorage.getItem("users")
            ) || [];


        // Find user

        const user =
            users.find(function (item) {

                return (
                    item.username === username &&
                    item.password === password
                );

            });


        // Login success

        if (user) {

            // Save current login session

            localStorage.setItem(
                "loggedInUser",
                username
            );


            loginMessage.textContent =
                "Login successful!";

            loginMessage.style.color =
                "green";


            // Open notes page

            window.location.replace(
                "notes.html"
            );

        }

        // Login failed

        else {

            loginMessage.textContent =
                "Invalid username or password.";

            loginMessage.style.color =
                "red";

        }

    });

}


// ========================================
// CREATE ACCOUNT
// ========================================

function goToRegister() {

    window.location.href =
        "register.html";

}