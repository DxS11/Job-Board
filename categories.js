function toggleText() {
    const moreText = document.getElementById("moretext");
    const togglebutton = document.getElementById("togglebutton");

    if(moreText.style.display == "none"){
        moreText.style.display = "block";
        togglebutton.innerHTML = "Show Less";
    } 
    else {
        moreText.style.display = "none";
        togglebutton.innerHTML = "Read More";
    }
}
function toggleText1() {
    const moreText = document.getElementById("moretext1");
    const togglebutton = document.getElementById("togglebutton1");

    if(moreText.style.display == "none"){
        moreText.style.display = "block";
        togglebutton.innerHTML = "Show Less";
    } 
    else {
        moreText.style.display = "none";
        togglebutton.innerHTML = "Read More";
    }
}
function toggleText2() {
    const moreText = document.getElementById("moretext2");
    const togglebutton = document.getElementById("togglebutton2");

    if(moreText.style.display == "none"){
        moreText.style.display = "block";
        togglebutton.innerHTML = "Show Less";
    } 
    else {
        moreText.style.display = "none";
        togglebutton.innerHTML = "Read More";
    }
}
function toggleText3() {
    const moreText = document.getElementById("moretext3");
    const togglebutton = document.getElementById("togglebutton3");

    if(moreText.style.display == "none"){
        moreText.style.display = "block";
        togglebutton.innerHTML = "Show Less";
    } 
    else {
        moreText.style.display = "none";
        togglebutton.innerHTML = "Read More";
    }
}
function toggleText4() {
    const moreText = document.getElementById("moretext4");
    const togglebutton = document.getElementById("togglebutton4");

    if(moreText.style.display == "none"){
        moreText.style.display = "block";
        togglebutton.innerHTML = "Show Less";
    } 
    else {
        moreText.style.display = "none";
        togglebutton.innerHTML = "Read More";
    }
}
function toggleText5() {
    const moreText = document.getElementById("moretext5");
    const togglebutton = document.getElementById("togglebutton5");

    if(moreText.style.display == "none"){
        moreText.style.display = "block";
        togglebutton.innerHTML = "Show Less";
    } 
    else {
        moreText.style.display = "none";
        togglebutton.innerHTML = "Read More";
    }
}
function SaveButton() {
    const savebutton = document.getElementById("savebutton")
    const savedheader = document.getElementById("savedheader")
    const saved = document.getElementById("Card1")
    const savediv = document.getElementById("savediv")
    alert("Saved !!")

}
const targetDate = new Date("Sep 8, 2025 00:00:00").getTime();

    const countdown = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      // Time calculations
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Show result
      document.getElementById("countdown").innerText =
        days + "d " + hours + "h " + minutes + "m " + seconds + "s" + " left";

      // If time is up
      if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerText = "Time's up!";
      }
    }, 1000);
    function SaveButton1() {
    const savebutton = document.getElementById("savebutton")
    const savedheader = document.getElementById("savedheader")
    const saved = document.getElementById("Card1")
    const savediv = document.getElementById("savediv")
    alert("Saved !!")

}
const targetDate1 = new Date("Sep 7, 2025 00:00:00").getTime();

    const countdown1 = setInterval(() => {
      const now1 = new Date().getTime();
      const distance1 = targetDate1 - now1;

      // Time calculations
      const days1 = Math.floor(distance1 / (1000 * 60 * 60 * 24));
      const hours1 = Math.floor((distance1 % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes1 = Math.floor((distance1 % (1000 * 60 * 60)) / (1000 * 60));
      const seconds1 = Math.floor((distance1 % (1000 * 60)) / 1000);

      // Show result
      document.getElementById("countdown1").innerText =
        days1 + "d " + hours1 + "h " + minutes1 + "m " + seconds1 + "s" + " left";

      // If time is up
      if (distance1 < 0) {
        clearInterval(countdown1);
        document.getElementById("countdown1").innerText = "Time's up!";
      }
    }, 1000);
    function SaveButton() {
    const savebutton = document.getElementById("savebutton")
    const savedheader = document.getElementById("savedheader")
    const saved = document.getElementById("Card1")
    const savediv = document.getElementById("savediv")
    alert("Saved !!")

}
const targetDate2 = new Date("Sep 15, 2025 00:00:00").getTime();

    const countdown2 = setInterval(() => {
      const now2 = new Date().getTime();
      const distance2 = targetDate2 - now2;

      // Time calculations
      const days2 = Math.floor(distance2 / (1000 * 60 * 60 * 24));
      const hours2 = Math.floor((distance2 % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes2 = Math.floor((distance2 % (1000 * 60 * 60)) / (1000 * 60));
      const seconds2 = Math.floor((distance2 % (1000 * 60)) / 1000);

      // Show result
      document.getElementById("countdown2").innerText =
        days2 + "d " + hours2 + "h " + minutes2 + "m " + seconds2 + "s" + " left";

      // If time is up
      if (distance2 < 0) {
        clearInterval(countdown2);
        document.getElementById("countdown2").innerText = "Time's up!";
      }
    }, 1000);
    function SaveButton() {
    const savebutton = document.getElementById("savebutton")
    const savedheader = document.getElementById("savedheader")
    const saved = document.getElementById("Card1")
    const savediv = document.getElementById("savediv")
    alert("Saved !!")

}
const targetDate3 = new Date("Sep 10, 2025 00:00:00").getTime();

    const countdown3 = setInterval(() => {
      const now3 = new Date().getTime();
      const distance3 = targetDate3 - now3;

      // Time calculations
      const days3 = Math.floor(distance3 / (1000 * 60 * 60 * 24));
      const hours3 = Math.floor((distance3 % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes3 = Math.floor((distance3 % (1000 * 60 * 60)) / (1000 * 60));
      const seconds3 = Math.floor((distance3 % (1000 * 60)) / 1000);

      // Show result
      document.getElementById("countdown3").innerText =
        days3 + "d " + hours3 + "h " + minutes3 + "m " + seconds3 + "s" + " left";

      // If time is up
      if (distance3 < 0) {
        clearInterval(countdown3);
        document.getElementById("countdown3").innerText = "Time's up!";
      }
    }, 1000);
    function SaveButton() {
    const savebutton = document.getElementById("savebutton")
    const savedheader = document.getElementById("savedheader")
    const saved = document.getElementById("Card1")
    const savediv = document.getElementById("savediv")
    alert("Saved !!")

}
const targetDate4 = new Date("Oct 2, 2025 00:00:00").getTime();

    const countdown4 = setInterval(() => {
      const now4 = new Date().getTime();
      const distance4 = targetDate4 - now4;

      // Time calculations
      const days4 = Math.floor(distance4 / (1000 * 60 * 60 * 24));
      const hours4 = Math.floor((distance4 % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes4 = Math.floor((distance4 % (1000 * 60 * 60)) / (1000 * 60));
      const seconds4 = Math.floor((distance4 % (1000 * 60)) / 1000);

      // Show result
      document.getElementById("countdown4").innerText =
        days4 + "d " + hours4 + "h " + minutes4 + "m " + seconds4 + "s" + " left";

      // If time is up
      if (distance4 < 0) {
        clearInterval(countdown4);
        document.getElementById("countdown4").innerText = "Time's up!";
      }
    }, 1000);
    function SaveButton() {
    const savebutton = document.getElementById("savebutton")
    const savedheader = document.getElementById("savedheader")
    const saved = document.getElementById("Card1")
    const savediv = document.getElementById("savediv")
    alert("Saved !!")

}
const targetDate5 = new Date("Sep 12, 2025 00:00:00").getTime();

    const countdown5 = setInterval(() => {
      const now5 = new Date().getTime();
      const distance5 = targetDate5 - now5;

      // Time calculations
      const days5 = Math.floor(distance5 / (1000 * 60 * 60 * 24));
      const hours5 = Math.floor((distance5 % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes5 = Math.floor((distance5 % (1000 * 60 * 60)) / (1000 * 60));
      const seconds5 = Math.floor((distance5 % (1000 * 60)) / 1000);

      // Show result
      document.getElementById("countdown5").innerText =
        days5 + "d " + hours5 + "h " + minutes5 + "m " + seconds5 + "s" + " left";

      // If time is up
      if (distance5 < 0) {
        clearInterval(countdown5);
        document.getElementById("countdown5").innerText = "Time's up!";
      }
    }, 1000); // update every second

// const jobs = [
//   {
//     title: "Front End Development",
//     description: "Get into the reigning tech business today !!",
//     category: "Front End",
//     location: "New York",
//     salary: "60-80",
//     time: "1d 23h 6m left"
//   },
//   {
//     title: "Software Development",
//     description: "Build, innovate and design softwares to change our world !!",
//     category: "Software",
//     location: "San Francisco",
//     salary: "80-100",
//     time: "2d 4h left"
//   },
//   {
//     title: "Product Designer",
//     description: "Unleash your Potential by designing your own world !!",
//     category: "Product",
//     location: "Los Angeles",
//     salary: "60-80",
//     time: "3d 1h left"
//   },
//   {
//     title: "BackEnd Developer",
//     description: "Actions Behind the Scenes Lies Great Power !!",
//     category: "Back End",
//     location: "Chicago",
//     salary: "40-60",
//     time: "1d 23h 6m left"
//   }
// ];

// function renderJobs(filter = {}) {
//   const container = document.getElementById("job-listings");
//   container.innerHTML = "";

//   const filteredJobs = jobs.filter(job => {
//     return (
//       (!filter.category || filter.category.includes(job.category)) &&
//       (!filter.location || filter.location.includes(job.location)) &&
//       (!filter.salary || filter.salary.includes(job.salary))
//     );
//   });

//   filteredJobs.forEach(job => {
//     const card = document.createElement("div");
//     card.className = "job-card";
//     card.innerHTML = `
//       <h4>${job.title}</h4>
//       <p>${job.description}</p>
//       <small>${job.time}</small>
//       <div class="buttons">
//         <button>Read More</button>
//         <button>Apply Now</button>
//       </div>
//     `;
//     container.appendChild(card);
//   });
// }

// function getFilters() {
//   const categories = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
//     .map(input => input.value);
//   const filter = {
//     category: categories.filter(c => ["Front End", "Software", "Product", "Back End", "UI/UX", "Data Analyst"].includes(c)),
//     location: categories.filter(c => ["New York", "San Francisco", "Los Angeles", "Chicago"].includes(c)),
//     salary: categories.filter(c => ["40-60", "60-80", "80-100"].includes(c))
//   };
//   return filter;
// }

// document.querySelectorAll('input[type="checkbox"]').forEach(input => {
//   input.addEventListener("change", () => {
//     renderJobs(getFilters());
//   });
// });

// renderJobs();
const savedContainer = document.getElementById("savedCategories");

    // Load saved categories on page load
    document.addEventListener("DOMContentLoaded", () => {
      const saved = JSON.parse(localStorage.getItem("savedCategories")) || [];
      saved.forEach(jobcards => displaySavedCategory(jobcards));
    });

    // Save a category
    function saveCategory(name) {
      let saved = JSON.parse(localStorage.getItem("savedCategories")) || [];

      // Prevent duplicates
      if (!saved.includes(name)) {
        saved.push(name);
        localStorage.setItem("savedCategories", JSON.stringify(saved));
        displaySavedCategory(name);
      }
    }

    // Display category in the saved section with remove button
    function displaySavedCategory(name) {
      const div = document.createElement("div");
      div.classList.add("saved-category");
      div.textContent = name;

      // Add remove button
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "X";
      removeBtn.classList.add("remove-btn");
      removeBtn.onclick = () => removeCategory(name, div);

      div.appendChild(removeBtn);
      savedContainer.appendChild(div);
    }

    // Remove category from saved list and localStorage
    function removeCategory(name, element) {
      let saved = JSON.parse(localStorage.getItem("savedCategories")) || [];
      saved = saved.filter(item => item !== name);
      localStorage.setItem("savedCategories", JSON.stringify(saved));

      // Remove from display
      savedContainer.removeChild(element);
  }
  const scrollUpBtn = document.getElementById("scrollUpBtn");

// Scroll to top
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
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


function Apply() {
  alert("Applied !!")
}