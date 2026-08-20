document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#contactForm");

    if (form) {

        form.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.querySelector("#name").value.trim();

            if (name) {
                alert(
                    `Gracias, ${name}. Tu mensaje fue recibido correctamente.`
                );

                form.reset();
            }

        });

    }


    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            const menu = document.querySelector(".navbar-collapse");

            if (
                menu &&
                menu.classList.contains("show")
            ) {

                const collapse = bootstrap.Collapse.getInstance(menu);

                if (collapse) {
                    collapse.hide();
                }

            }

        });

    });

});