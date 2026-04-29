// ===== 1. skill 슬라이드 =====
document.querySelectorAll(".skill-track-inner").forEach(function(inner) {
    const clone = inner.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    inner.parentNode.appendChild(clone);
});


// ===== 2. 섹션 스크롤 =====
const main = document.querySelector("main");
const sections = document.querySelectorAll(".full-section");
let currentIndex = 0;
let isScrolling = false;

function goToSection(index) {
    if (index < 0 || index >= sections.length) return;

    currentIndex = index;

    main.scrollTo({
        top: sections[index].offsetTop,
        behavior: "smooth"
    });

    isScrolling = true;
    setTimeout(() => isScrolling = false, 800);
}

main.addEventListener("wheel", function(e) {
    if (isScrolling) return;

    const portfolio = document.querySelector(".portfolio");
    const portfolioBottom = portfolio.offsetTop + portfolio.offsetHeight;
    const scrollBottom = main.scrollTop + main.clientHeight;


    if (currentIndex === 3) {
        if (e.deltaY > 0 && scrollBottom < portfolioBottom - 10) {
            return; 
        }
    }

    if (e.deltaY > 0) {
        goToSection(currentIndex + 1);
    } else {
        goToSection(currentIndex - 1);
    }
});


// ===== 3. 헤더 메뉴 이동 =====
const navLinks = document.querySelectorAll("header .gnb ul li a");

navLinks.forEach(function(link, i) {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        goToSection(i);
    });
});


// ===== 4. 메인 텍스트 애니메이션 =====
window.addEventListener("load", function() {
    const mainH2 = document.querySelector(".mainpage .main_content_wrap h2");
    const mainP  = document.querySelector(".mainpage .main_content_wrap p");

    setTimeout(function() {
        mainH2.classList.add("show");
    }, 200);

    setTimeout(function() {
        mainP.classList.add("show");
    }, 500);
});


// ===== 5. 헤더 숨김 / 등장 =====
// ===== 헤더 스크롤 숨김 / 복귀 =====
const header = document.querySelector("header");
const mainEl = document.querySelector("main");

let lastScrollTop = 0;

mainEl.addEventListener("scroll", function () {
    let currentScroll = mainEl.scrollTop;

    if (currentScroll <= 0) {
        // 최상단 → 무조건 보이기
        header.style.transform = "translateY(0)";
    } else if (currentScroll > lastScrollTop) {
        // ↓ 아래로 → 숨김
        header.style.transform = "translateY(-100%)";
    } else {
        // ↑ 위로 → 보임
        header.style.transform = "translateY(0)";
    }

    lastScrollTop = currentScroll;
});

// ===== 6. 스크롤 등장 애니메이션 =====
const fadeEls = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.2
});

fadeEls.forEach(function(el) {
    observer.observe(el);
});


// ===== 7. 포트폴리오 필터 =====
const filterBtns = document.querySelectorAll(".portfolio-filter .filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {

        filterBtns.forEach(function(b) {
            b.classList.remove("active");
        });
        this.classList.add("active");

        var filter = this.getAttribute("data-filter");

        portfolioItems.forEach(function(item) {
            var category = item.getAttribute("data-category");

            if (filter === "all") {
                item.classList.remove("hidden");
            } else if (category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
});
// ===== 8. 탑버튼 =====
const topBtn = document.getElementById("topBtn");

// 스크롤 내려가면 버튼 등장
mainEl.addEventListener("scroll", function () {
    if (mainEl.scrollTop > 300) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

// 클릭하면 첫 번째 섹션(Home)으로 이동
topBtn.addEventListener("click", function () {
    goToSection(0);
});