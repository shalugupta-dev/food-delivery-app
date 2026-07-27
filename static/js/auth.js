// ======================================
// LOGIN
// ======================================

const loginForm =
    document.getElementById(
        "loginForm"
    );


if (loginForm) {

    loginForm.addEventListener(

        "submit",

        async function(event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "loginEmail"
                ).value;


            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            const response =
                await fetch(

                    "/api/auth/login",

                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                            "application/json"

                        },

                        body:

                            JSON.stringify({

                                email: email,

                                password: password

                            })

                    }

                );


            const data =
                await response.json();


            const message =
                document.getElementById(
                    "loginMessage"
                );


            if (response.ok) {


                localStorage.setItem(

                    "access_token",

                    data.access_token

                );


                localStorage.setItem(

                    "user_name",

                    data.user.full_name

                );


                message.textContent =
                    "Login successful";


                window.location.href =
                    "/";

            } else {


                message.textContent =
                    data.message;

            }

        }

    );

}



// ======================================
// REGISTER
// ======================================

const registerForm =
    document.getElementById(
        "registerForm"
    );


if (registerForm) {

    registerForm.addEventListener(

        "submit",

        async function(event) {

            event.preventDefault();


            const fullName =
                document.getElementById(
                    "fullName"
                ).value;


            const email =
                document.getElementById(
                    "registerEmail"
                ).value;


            const password =
                document.getElementById(
                    "registerPassword"
                ).value;


            const response =
                await fetch(

                    "/api/auth/register",

                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                            "application/json"

                        },

                        body:

                            JSON.stringify({

                                full_name:
                                fullName,

                                email:
                                email,

                                password:
                                password

                            })

                    }

                );


            const data =
                await response.json();


            const message =
                document.getElementById(

                    "registerMessage"

                );


            if (response.ok) {


                message.textContent =
                    "Registration successful";


                setTimeout(

                    function() {

                        window.location.href =
                            "/api/auth/login";

                    },

                    1000

                );


            } else {


                message.textContent =
                    data.message;

            }

        }

    );

}