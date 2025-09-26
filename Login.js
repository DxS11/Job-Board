function ValidateForm() {
    let name = document.getElementById("fname").value;
    let email = document.getElementById("email").value;
    let number = document.getElementById("password").value;

    errorMessage.innerHTML = "";
    document.getElementById('errorMessage').style.color = 'red';

    if (name.length = null) {
        errorMessage.innerHTML = "Incomplete Login";
        return false;
    }
    if(!email.includes('@') || !email.includes('.com') || email.includes(' ')) {
        errorMessage.innerHTML = "Incomplete Login";
        return false;
    }
    if(number.length !== 11) {
        errorMessage4.innerHTML = "Incomplete Login";
        return false;
    }
    alert("We'll get back to you shortly !")
    return  true;
}
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show/Hide button on scroll
window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    scrollUpBtn.classList.add("show");
  } else {
    scrollUpBtn.classList.remove("show");
  }
});