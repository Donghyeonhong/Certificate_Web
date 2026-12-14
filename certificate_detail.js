let certificate_name = decodeURIComponent(location.search.replace("?name=", ""));

let name_area = document.querySelector("#certificate_name");

let department_area = document.querySelector("#certificate_department");

let description_area = document.querySelector("#certificate_description");

let subject_area = document.querySelector("#certificate_subject");

let qualification_area = document.querySelector("#certificate_qualification");

name_area.textContent = certificate_name;

if (certificate_name == "정보처리기사" || certificate_name == "SQLD" || certificate_name == "리눅스마스터 2급" || certificate_name == "네트워크관리사 2급") {

    department_area.textContent = "컴퓨터공학과";

} else if (certificate_name == "전기기사" || certificate_name == "전기공사기사" || certificate_name == "소방설비기사" || certificate_name == "전기산업기사") {

    department_area.textContent = "전기공학과";

} else if (certificate_name == "일반기계기사" || certificate_name == "기계설계기사" || certificate_name == "공조냉동기계기사" || certificate_name == "건설기계설비기사") {

    department_area.textContent = "기계공학과";

} else if (certificate_name == "건축기사" || certificate_name == "건축산업기사" || certificate_name == "실내건축기사" || certificate_name == "건설안전기사") {

    department_area.textContent = "건축공학과";

}



if (certificate_name == "정보처리기사") {
    description_area.textContent = "소프트웨어 개발과 데이터베이스, 프로그래밍 등 IT 시스템 전반에 대한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "SQLD") {
    description_area.textContent = "데이터베이스의 기본 개념과 SQL 활용 능력, 데이터 모델링에 대한 이해도를 평가하는 국가공인 자격증입니다.";

} else if (certificate_name == "리눅스마스터 2급") {
    description_area.textContent = "리눅스 운영체제의 기본 명령어와 시스템 관리, 네트워크 및 서버 운영에 관한 실무 능력을 평가하는 자격증입니다.";

} else if (certificate_name == "네트워크관리사 2급") {
    description_area.textContent = "네트워크의 구성과 관리, 서버 운영 및 네트워크 장비 설정 등에 필요한 실무 능력을 평가하는 국가공인 민간자격입니다.";

} else if (certificate_name == "전기기사") {
    description_area.textContent = "전기 설비의 설계와 시공, 유지 및 안전 관리에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "전기공사기사") {
    description_area.textContent = "전기공사의 설계와 시공, 공사 관리 및 안전 관리에 필요한 전문 지식과 실무 능력을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "소방설비기사") {
    description_area.textContent = "소방시설의 설계와 시공, 점검 및 유지 관리에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "전기산업기사") {
    description_area.textContent = "전기 설비의 운용과 관리, 점검 및 유지 보수에 필요한 실무 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "일반기계기사") {
    description_area.textContent = "기계 설계와 제작, 기계 장치의 운용 및 정비 등에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "기계설계기사") {
    description_area.textContent = "기계 요소와 기계 장치의 설계, 제도 및 설계 관련 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "공조냉동기계기사") {
    description_area.textContent = "냉동 및 공조 설비의 설계와 시공, 운전 및 유지 관리에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "건설기계설비기사") {
    description_area.textContent = "건설기계 설비의 설계와 제작, 운용 및 유지 관리에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "건축기사") {
    description_area.textContent = "건축물의 계획과 설계, 시공 및 공사 관리에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "건축산업기사") {
    description_area.textContent = "건축 시공과 건축 구조, 건축 관련 실무 업무에 필요한 기초 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "실내건축기사") {
    description_area.textContent = "실내 공간의 계획과 설계, 시공 및 마감 등에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

} else if (certificate_name == "건설안전기사") {
    description_area.textContent = "건설 현장의 안전사고 예방과 위험 요소 분석, 안전 관리 업무에 필요한 전문 지식과 기술을 평가하는 국가기술자격입니다.";

}

if (certificate_name == "정보처리기사") {
    subject_area.textContent = "필기: 소프트웨어설계, 소프트웨어개발, 데이터베이스구축, 프로그래밍언어활용, 정보시스템구축관리\n\n" + "실기: 정보처리 실무";

} else if (certificate_name == "소방설비기사") {
    subject_area.textContent = "필기: 소방원론, 소방전기일반, 소방관계법규, 소방전기시설의 구조 및 원리\n\n" + "실기: 소방전기시설 설계 및 시공 실무";

} else if (certificate_name == "전기기사") {
    subject_area.textContent = "필기: 전기자기학, 전력공학, 전기기기, 회로이론 및 제어공학, 전기설비기술기준\n\n" + "실기: 전기설비설계 및 관리";

} else if (certificate_name == "전기공사기사") {
    subject_area.textContent = "필기: 전기응용 및 공사재료, 전력공학, 전기기기, 회로이론 및 제어공학, 전기설비기술기준\n\n" + "실기: 전기설비 견적 및 시공";

} else if (certificate_name == "전기산업기사") {
    subject_area.textContent = "필기: 전기자기학, 전력공학, 전기기기, 회로이론, 전기설비기술기준\n\n" + "실기: 전기설비설계 및 관리";

} else if (certificate_name == "SQLD") {
    subject_area.textContent = "필기: 데이터 모델링의 이해 (10문항)\n\n" + "SQL 기본 및 활용 (40문항)\n\n" + "시험시간: 90분 / 총 50문항";

} else if (certificate_name == "리눅스마스터 2급") {
    subject_area.textContent = "1차: 리눅스 일반\n\n" + "2차: 리눅스 운영 및 관리, 리눅스 활용\n\n" + "1차 온라인시험 50문항 / 2차 필기시험 80문항";

} else if (certificate_name == "네트워크관리사 2급") {
    subject_area.textContent = "필기: 네트워크 일반, TCP/IP, NOS, 네트워크 운용기기\n\n" + "실기: LAN 전송매체, 네트워크 설계 및 구축, TCP/IP, NOS, 네트워크 운용기기";

} else if (certificate_name == "일반기계기사") {
    subject_area.textContent = "필기: 기계제도 및 설계, 기계재료 및 제작, 구조 해석, 열·유체 해석\n\n" + "실기: 기계설계 실무";

} else if (certificate_name == "기계설계기사") {
    subject_area.textContent = "2024년 1월 1일부터 일반기계기사와 통합 시행됩니다.\n\n" + "현재 별도의 검정형 시험 일정은 없습니다.";

} else if (certificate_name == "공조냉동기계기사") {
    subject_area.textContent = "필기: 에너지관리, 공조냉동설계, 시운전 및 안전관리, 유지보수 공사관리\n\n" + "실기: 냉동 및 냉난방설계";

} else if (certificate_name == "건설기계설비기사") {
    subject_area.textContent = "필기: 재료역학, 기계열역학, 기계유체역학, 유체기계 및 유압기기, 건설기계일반 및 플랜트배관\n\n" + "실기: 건설기계설계 실무";

} else if (certificate_name == "건축기사") {
    subject_area.textContent = "필기: 건축계획, 건축시공, 건축구조, 건축설비, 건축관계법규\n\n" + "실기: 건축시공 실무";

} else if (certificate_name == "건축산업기사") {
    subject_area.textContent = "필기: 건축계획, 건축시공, 건축구조, 건축설비, 건축관계법규\n\n" + "실기: 건축시공 실무";

} else if (certificate_name == "실내건축기사") {
    subject_area.textContent = "필기: 실내디자인 계획, 실내디자인 색채 및 사용자 행태분석, 실내디자인 시공 및 재료, 실내디자인 환경\n\n" + "실기: 실내디자인 실무";

} else if (certificate_name == "건설안전기사") {
    subject_area.textContent = "필기: 산업재해 예방 및 안전보건교육, 인간공학 및 위험성 평가·관리, 건설재료, 건설시공, 건설공사 안전관리\n\n" + "실기: 건설안전 실무";

}


if (certificate_name == "정보처리기사") {
    qualification_area.textContent =
        "관련 학과 4년제 대학 졸업자 또는 졸업 예정자\n\n" + "관련 분야 실무 경력 4년 이상\n\n" + "산업기사 취득 후 관련 실무 경력 1년 이상 등";

} else if (certificate_name == "소방설비기사") {
    qualification_area.textContent =
        "관련 학과 4년제 대학 졸업자 또는 졸업 예정자\n\n" + "관련 분야 실무 경력 4년 이상\n\n" + "산업기사 취득 후 관련 실무 경력 1년 이상 등";

} else if (certificate_name == "전기기사" ||
        certificate_name == "전기공사기사") {
            qualification_area.textContent = "관련 학과 4년제 대학 졸업자 또는 졸업 예정자\n\n" + "관련 분야 실무 경력 4년 이상\n\n" + "산업기사 취득 후 관련 실무 경력 1년 이상 등";

} else if (certificate_name == "전기산업기사") {
    qualification_area.textContent = "관련 학과 전문대학 졸업자 또는 졸업 예정자\n\n" + "관련 분야 실무 경력 2년 이상\n\n" + "기능사 취득 후 관련 실무 경력 1년 이상 등";

} else if (certificate_name == "SQLD") {
    qualification_area.textContent = "응시 자격 제한 없음\n\n" + "학력 및 경력과 관계없이 누구나 응시 가능";

} else if (certificate_name == "리눅스마스터 2급") {
    qualification_area.textContent = "1차: 응시 자격 제한 없음\n\n" + "2차: 1차 시험 합격자\n\n" + "1차 합격 후 2년 이내 응시 가능";

} else if (certificate_name == "네트워크관리사 2급") {
    qualification_area.textContent = "필기: 응시 자격 제한 없음\n\n" + "실기: 필기시험 합격자\n\n" + "필기 합격 후 2년 이내 응시 가능";

} else if (certificate_name == "일반기계기사" || certificate_name == "공조냉동기계기사" || certificate_name == "건설기계설비기사") {
    qualification_area.textContent = "관련 학과 4년제 대학 졸업자 또는 졸업 예정자\n\n" + "관련 분야 실무 경력 4년 이상\n\n" + "산업기사 취득 후 관련 실무 경력 1년 이상 등";

} else if (certificate_name == "기계설계기사") {
    qualification_area.textContent = "2024년 1월 1일부터 일반기계기사와 통합 시행됩니다.\n\n" + "현재 별도의 검정형 시험은 시행되지 않습니다.";

} else if (certificate_name == "건축기사" || certificate_name == "실내건축기사" || certificate_name == "건설안전기사") {
    qualification_area.textContent = "관련 학과 4년제 대학 졸업자 또는 졸업 예정자\n\n" + "관련 분야 실무 경력 4년 이상\n\n" + "산업기사 취득 후 관련 실무 경력 1년 이상 등";

} else if (certificate_name == "건축산업기사") {
    qualification_area.textContent = "관련 학과 전문대학 졸업자 또는 졸업 예정자\n\n" + "관련 분야 실무 경력 2년 이상\n\n" + "기능사 취득 후 관련 실무 경력 1년 이상 등";
    
}