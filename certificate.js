let certificate_list = [
    "정보처리기사", "SQLD", "리눅스마스터 2급", "네트워크관리사 2급","전기기사", "전기공사기사", "소방설비기사", "전기산업기사", "일반기계기사","기계설계기사", "공조냉동기계기사", "건설기계설비기사", "건축기사","건축산업기사", "실내건축기사", "건설안전기사"
];

let certificate_input = document.querySelector("#certificate_input");
let search_button = document.querySelector("#search_button");
let search_result_area = document.querySelector("#search_result");

let department_select = document.querySelector("#department_select");
let certificate_result = document.querySelector("#certificate_result");

function search_certificate() {
    let search_word = certificate_input.value.trim();

    if (search_word == "") {
        search_result_area.innerHTML = "<p>검색어를 입력해주세요.</p>";
        return;
    }
    let search_result = [];

    for (let i = 0; i < certificate_list.length; i++) {
        if (certificate_list[i].includes(search_word)) {
            search_result.push(certificate_list[i]);
        }
    }

    if (search_result.length > 0) {
        search_result_area.innerHTML = "";
        for (let i = 0; i < search_result.length; i++) {
            search_result_area.innerHTML += "<div class='result_card'><h3>" + search_result[i] + "</h3></div>";
        }

        let search_cards = document.querySelectorAll("#search_result .result_card");

        for (let i = 0; i < search_cards.length; i++) {
            search_cards[i].addEventListener("mouseover", function() {
                search_cards[i].style.backgroundColor = "#e8f1eb";
                search_cards[i].style.transform = "translateY(-5px)";
            });

            search_cards[i].addEventListener("mouseout", function() {
                search_cards[i].style.backgroundColor = "#ffffff";
                search_cards[i].style.transform = "translateY(0px)";
            });

            search_cards[i].addEventListener("click", function() {
                location.href = "certificate_detail.html?name=" + encodeURIComponent(search_result[i]);
            });
        }
    } else {
        search_result_area.innerHTML = "<p>검색 결과가 없습니다.</p>";
    }
}

search_button.addEventListener("click", search_certificate);

certificate_input.addEventListener("keydown", function(event) {
    if (event.key == "Enter") {
        search_certificate();
    }
});



department_select.addEventListener("change", function() {
    let department = department_select.value;

    if (department == "computer") {
        certificate_result.innerHTML =
            "<div class='result_card'><h3>정보처리기사</h3></div>" +
            "<div class='result_card'><h3>SQLD</h3></div>" +
            "<div class='result_card'><h3>리눅스마스터 2급</h3></div>" +
            "<div class='result_card'><h3>네트워크관리사 2급</h3></div>";
    }
    else if (department == "electrical") {
        certificate_result.innerHTML =
            "<div class='result_card'><h3>전기기사</h3></div>" +
            "<div class='result_card'><h3>전기공사기사</h3></div>" +
            "<div class='result_card'><h3>소방설비기사</h3></div>" +
            "<div class='result_card'><h3>전기산업기사</h3></div>";
    }
    else if (department == "mechanical") {
        certificate_result.innerHTML =
            "<div class='result_card'><h3>일반기계기사</h3></div>" +
            "<div class='result_card'><h3>기계설계기사</h3></div>" +
            "<div class='result_card'><h3>공조냉동기계기사</h3></div>" +
            "<div class='result_card'><h3>건설기계설비기사</h3></div>";
    }
    else if (department == "architecture") {
        certificate_result.innerHTML =
            "<div class='result_card'><h3>건축기사</h3></div>" +
            "<div class='result_card'><h3>건축산업기사</h3></div>" +
            "<div class='result_card'><h3>실내건축기사</h3></div>" +
            "<div class='result_card'><h3>건설안전기사</h3></div>";
    }
    else {
        certificate_result.textContent = "";
    }

    let result_card = document.querySelectorAll("#certificate_result .result_card");

    for (let i = 0; i < result_card.length; i++) {
        result_card[i].addEventListener("mouseover", function() {
            result_card[i].style.backgroundColor = "#e8f1eb";
            result_card[i].style.transform = "translateY(-5px)";
        });

        result_card[i].addEventListener("mouseout", function() {
            result_card[i].style.backgroundColor = "#ffffff";
            result_card[i].style.transform = "translateY(0px)";
        });

        result_card[i].addEventListener("click", function() {
            location.href = "certificate_detail.html?name=" + encodeURIComponent(result_card[i].textContent);
        });
    }
});