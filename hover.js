let today = new Date();

let year = today.getFullYear();
let month = today.getMonth() + 1;
let date = today.getDate();

let popular = document.querySelectorAll(".popular");
let department = document.querySelectorAll(".department_card");
let certificate = document.querySelectorAll(".certificate_card");
let career = document.querySelectorAll(".career_card");

let result_card = document.querySelectorAll(".result_card");

let certificate_cards = document.querySelectorAll(".certificate_section .certificate_card");

document.querySelector("#current_date").textContent = year + "년 " + month + "월 " + date + "일";

popular.forEach(function(card){
    card.addEventListener("mouseover", function(){
        card.style.backgroundColor = "#e8f1eb";
        card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseout", function(){
        card.style.backgroundColor = "white";
        card.style.transform = "translateY(0px)";
    });
});

department.forEach(function(card){
    card.addEventListener("mouseover", function(){
        card.style.transform = "translateY(-5px)";
        card.style.backgroundColor = "#e8f1eb";
    });

    card.addEventListener("mouseout", function(){
        card.style.transform = "translateY(0px)";
        card.style.backgroundColor = "#ffffff";
    });
});

certificate.forEach(function(card){
    card.addEventListener("mouseover", function(){
        card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseout", function(){
        card.style.transform = "translateY(0px)";
    });
});

career.forEach(function(card){
    card.addEventListener("mouseover", function(){
        card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseout", function(){
        card.style.transform = "translateY(0px)";
    });
});

if (document.querySelector("#certificate_name") == null) {

    for (let i = 0; i < certificate_cards.length; i++) {
        certificate_cards[i].addEventListener("click", function() {
            let name = certificate_cards[i].querySelector("h3").textContent;

            if (name == "SQL 개발자(SQLD)") {
                name = "SQLD";
            } else if (name == "소방설비기사(전기분야)") {
                name = "소방설비기사";
            }

            location.href = "certificate_detail.html?name=" +
                encodeURIComponent(name);
        });
    }
}