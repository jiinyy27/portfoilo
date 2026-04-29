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
    main.scrollTo({ top: sections[index].offsetTop, behavior: "smooth" });
    isScrolling = true;
    setTimeout(() => isScrolling = false, 1200); /* 1200ms — 관성 스크롤 튕김 방지 */
}

main.addEventListener("wheel", function(e) {
    if (isScrolling) return;

    const portfolio = document.querySelector(".portfolio");
    const portfolioTop    = portfolio.offsetTop;
    const portfolioBottom = portfolio.offsetTop + portfolio.offsetHeight;
    const scrollTop    = main.scrollTop;
    const scrollBottom = main.scrollTop + main.clientHeight;

    if (currentIndex === 3) {
        if (e.deltaY > 0 && scrollBottom < portfolioBottom - 10) return;
        if (e.deltaY < 0 && scrollTop > portfolioTop + 10) return;
    }

    e.preventDefault();

    if (e.deltaY > 0) {
        goToSection(currentIndex + 1);
    } else {
        goToSection(currentIndex - 1);
    }
}, { passive: false });


// ===== 3. 헤더 메뉴 이동 =====
document.querySelectorAll("header .gnb ul li a").forEach(function(link, i) {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        goToSection(i);
    });
});


// ===== 4. 메인 텍스트 애니메이션 =====
window.addEventListener("load", function() {

    const mainH2 = document.querySelector(".mainpage .main_content_wrap h2");
    const mainP  = document.querySelector(".mainpage .main_content_wrap p");

    /* --- 타자 효과 ---
       원본 텍스트를 저장해두고 한 글자씩 innerHTML에 추가
       <br> 태그는 그대로 유지해서 줄바꿈 보존
    */
    function typeWriter(el, fullHTML, speed, onDone) {
        /* HTML 태그를 유지하면서 타이핑하려면
           텍스트 노드만 한 글자씩 넣고, <br>은 즉시 삽입 */

        /* fullHTML 을 텍스트+<br> 단위로 쪼갬
           예) "Designing beyond<br>the screen"
           → ["Designing beyond", "<br>", "the screen"] */
        const parts = fullHTML.split(/(<br\s*\/?>)/i);

        let partIdx = 0;
        let charIdx = 0;
        el.innerHTML = "";  /* 비우기 */

        function tick() {
            if (partIdx >= parts.length) {
                if (onDone) onDone();
                return;
            }

            const part = parts[partIdx];

            /* <br> 태그면 바로 삽입 후 다음 part */
            if (/^<br/i.test(part)) {
                el.innerHTML += "<br>";
                partIdx++;
                charIdx = 0;
                setTimeout(tick, speed);
                return;
            }

            /* 일반 텍스트: 한 글자씩 */
            if (charIdx < part.length) {
                el.innerHTML += part[charIdx];
                charIdx++;
                setTimeout(tick, speed);
            } else {
                partIdx++;
                charIdx = 0;
                setTimeout(tick, speed);
            }
        }

        tick();
    }

    /* h2 원본 HTML 저장 ("Designing beyond<br>the screen") */
    const h2HTML = mainH2.innerHTML;

    /* 타자 시작 300ms 전까지 투명 유지 (CSS에서 이미 opacity:0) */
    setTimeout(function() {
        /* opacity:1 클래스 추가 → CSS transition 없이 즉시 보임 */
        mainH2.style.transition = "none";
        mainH2.style.opacity   = "1";
        mainH2.style.transform = "translateY(0)";

        typeWriter(mainH2, h2HTML, 65, function() {
            /* h2 완료 → p 태그 fade-up */
            setTimeout(function() {
                mainP.classList.add("show");
            }, 200);
        });
    }, 400);
});


// ===== 5. 헤더 숨김 / 등장 =====
const header = document.querySelector("header");
const mainEl = document.querySelector("main");
let lastScrollTop = 0;

mainEl.addEventListener("scroll", function () {
    let currentScroll = mainEl.scrollTop;
    if (currentScroll <= 0) {
        header.style.transform = "translateY(0)";
    } else if (currentScroll > lastScrollTop) {
        header.style.transform = "translateY(-100%)";
    } else {
        header.style.transform = "translateY(0)";
    }
    lastScrollTop = currentScroll;
});


// ===== 6. 스크롤 등장 애니메이션 =====
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".fade-up").forEach(function(el) {
    observer.observe(el);
});


// ===== 7. 포트폴리오 필터 =====
const filterBtns    = document.querySelectorAll(".portfolio-filter .filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
        filterBtns.forEach(function(b) { b.classList.remove("active"); });
        this.classList.add("active");

        var filter = this.getAttribute("data-filter");

        portfolioItems.forEach(function(item) {
            var category = item.getAttribute("data-category");
            if (filter === "all" || category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
});


// ===== 8. 탑버튼 =====
const topBtn = document.getElementById("topBtn");

mainEl.addEventListener("scroll", function () {
    if (mainEl.scrollTop > 300) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

topBtn.addEventListener("click", function () {
    goToSection(0);
});
