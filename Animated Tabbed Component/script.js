"use strict";

// const tabs = document.querySelectorAll(".tab_btn");
// const allContent = document.querySelectorAll(".content");
// let line = document.querySelector(".line");

// tabs.forEach((tab, index) => {
//   tab.addEventListener("click", (e) => {
//     // This is loop inside of loop, we have to do it this way to make sure all the tab active class is removed on all others

//     tabs.forEach((tab) => tab.classList.remove("active"));

//     // Adding the class back to the click button
//     tab.classList.add("active");

//     // Making the line animation work.
//     // line.style.width = e.target.offsetWidth + "px";
//     // line.style.left = e.target.offsetRight + "px";

//     // Removing all the content active class
//     allContent.forEach((content) => content.classList.remove("active"));

//     allContent[index].classList.add("active");

//     console.log(
//       "offsetWidth / offsetLeft",
//       e.target.offsetWidth,
//       e.target.offsetLeft
//     );.
//   });
// });

// question:
// 1. What e.target.offsetWidth and e.target.offsetLeft
// 2. Compare this code with the previous tab built

const allTabsEl = document.querySelectorAll(".tab_btn");
const lineEl = document.querySelector(".line");
const allContents = document.querySelectorAll(".content");

allTabsEl.forEach(function (tabPane, i) {
  // Adding event listerner to the tab pane.
  tabPane.addEventListener("click", (e) => {
    // Remve all the active class from the tab pane
    allTabsEl.forEach((btn) => btn.classList.remove("active"));

    // Add it to the click element
    tabPane.classList.add("active");

    // Making the indicator work
    lineEl.style.width = e.target.offsetWidth + "px";
    lineEl.style.left = e.target.offsetLeft + "px";

    // Removing all the active class on the content
    allContents.forEach((content) => content.classList.remove("active"));

    // Add it back to the click content
    allContents[i].classList.add("active");
  });
});

// We want to add active class to the click element and remove it from all others.
