let engineering = document.querySelector(".engineering");
let engineering_list = document.querySelector(".engineering_list");
let arrow = document.querySelector(".engineering span");

engineering_list.style.height = "0px";

engineering.addEventListener("click", function(){
    if (engineering_list.style.height == "0px") {
        engineering_list.style.height = "250px";
        arrow.textContent = " ▲";
    } else {
        engineering_list.style.height = "0px";
        arrow.textContent = " ▼";
    };
})

