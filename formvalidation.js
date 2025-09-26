function ValidateForm() {
    let name = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let email = document.getElementById("email").value;
    let number = document.getElementById("number").value;
    let Message = document.getElementById("Message").value;
    let errorMessage = document.getElementById("errorMessage");
    let errorMessage2 = document.getElementById("errorMessage2");
    let errorMessage3 = document.getElementById("errorMessage3");
    let errorMessage4 = document.getElementById("errorMessage4");
    let errorMessage5 = document.getElementById("errorMessage5");

    errorMessage.innerHTML = "";
    errorMessage2.innerHTML = "";
    errorMessage3.innerHTML = "";
    errorMessage4.innerHTML = "";
    errorMessage5.innerHTML = "";
    document.getElementById('errorMessage').style.color = 'red';
    document.getElementById('errorMessage2').style.color = 'red';
    document.getElementById('errorMessage3').style.color = 'red';
    document.getElementById('errorMessage4').style.color = 'red';
    document.getElementById('errorMessage5').style.color = 'red';

    if (name.length < 5) {
        errorMessage.innerHTML = "Invalid Name.";
        return false;
    }
    if (lname.length < 1) {
        errorMessage2.innerHTML = "Invalid Name";
        return false;
    }

    if(!email.includes('@') || !email.includes('.com') || email.includes(' ')) {
        errorMessage3.innerHTML = "Enter a Valid email address";
        return false;
    }
    if(number.length !== 11) {
        errorMessage4.innerHTML = 'Not a valid Phone number';
        return false;
    }
    if (Message.length === null) {
        errorMessage2.innerHTML = "No Message ??";
        return false;
    }
    

    alert("We'll get back to you shortly !")
    return  true;
}