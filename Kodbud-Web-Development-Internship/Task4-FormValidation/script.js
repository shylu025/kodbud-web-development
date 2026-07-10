document.getElementById("myForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let phonePattern = /^[0-9]{10}$/;

    if(name === ""){
        result.style.color="red";
        result.innerHTML="Please enter your name.";
        return;
    }

    if(!email.match(emailPattern)){
        result.style.color="red";
        result.innerHTML="Please enter a valid email.";
        return;
    }

    if(!phone.match(phonePattern)){
        result.style.color="red";
        result.innerHTML="Phone number must be exactly 10 digits.";
        return;
    }

    if(message === ""){
        result.style.color="red";
        result.innerHTML="Please enter your message.";
        return;
    }

    result.style.color="green";
    result.innerHTML="Form submitted successfully!";

    document.getElementById("myForm").reset();

});