
let form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        alert("Thank you, " + name + "! Your enquiry has been received.");

        form.reset();

    });

}


