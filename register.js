// ========================================
// REGISTER
// ========================================

const registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            // Stop page refresh

            event.preventDefault();


            const username =
                document.getElementById(
                    "registerUsername"
                ).value.trim();


            const password =
                document.getElementById(
                    "registerPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                ).value;


            const registerMessage =
                document.getElementById(
                    "registerMessage"
                );


            // Empty fields

            if (
                username === "" ||
                password === "" ||
                confirmPassword === ""
            ) {

                registerMessage.textContent =
                    "Please fill in all fields.";

                registerMessage.style.color =
                    "red";

                return;
            }


            // Password match

            if (
                password !== confirmPassword
            ) {

                registerMessage.textContent =
                    "Passwords do not match.";

                registerMessage.style.color =
                    "red";

                return;
            }


            // Get existing users

            let users =
                JSON.parse(
                    localStorage.getItem("users")
                ) || [];


            // Check duplicate username

            const existingUser =
                users.find(function (user) {

                    return (
                        user.username === username
                    );

                });


            if (existingUser) {

                registerMessage.textContent =
                    "Username already exists.";

                registerMessage.style.color =
                    "red";

                return;
            }


            // Create new user

            const newUser = {

                username: username,

                password: password

            };


            users.push(newUser);


            // Save users

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );


            registerMessage.textContent =
                "Account created successfully!";

            registerMessage.style.color =
                "green";


            // Clear fields

            document.getElementById(
                "registerUsername"
            ).value = "";

            document.getElementById(
                "registerPassword"
            ).value = "";

            document.getElementById(
                "confirmPassword"
            ).value = "";


            // Go to login after 1 second

            setTimeout(function () {

                window.location.replace(
                    "index.html"
                );

            }, 1000);

        }
    );

}


// ========================================
// BACK TO LOGIN
// ========================================

function goToLogin() {

    window.location.replace(
        "index.html"
    );

}