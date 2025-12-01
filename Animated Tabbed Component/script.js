"use strict";

const tabs = document.querySelectorAll(".tab_btn");
const allContent = document.querySelectorAll(".content");
let line = document.querySelector(".line");

tabs.forEach((tab, index) => {
  tab.addEventListener("click", (e) => {
    // This is loop inside of loop, we have to do it this way to make sure all the tab active class is removed on all others

    tabs.forEach((tab) => tab.classList.remove("active"));

    // Adding the class back to the click button
    tab.classList.add("active");

    // Making the line animation work.
    line.style.width = e.target.offsetWidth + "px";
    line.style.left = e.target.offsetLeft + "px";

    // Removing all the content active class
    allContent.forEach((content) => content.classList.remove("active"));

    allContent[index].classList.add("active");

    console.log(
      "offsetWidth / offsetLeft",
      e.target.offsetWidth,
      e.target.offsetLeft
    );
  });
});

// question:
// 1. What e.target.offsetWidth and e.target.offsetLeft
// 2. Compare this code with the previous tab built
