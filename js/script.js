$(document).ready(function () {


    // 데이터 포커스 처리시킴 


    // 스판 클릭했을때 버튼처럼 동작하게 작업
    document.querySelector('.sbottom-fir-spa').addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault(); // 스페이스 눌렀을 때 스크롤 방지
            this.click();       // 클릭 동작 실행
        }
    });
});
/* #################################################################################
    swiper
################################################################################# */

var ManualSwiper;

function easyManualSwiper() {
    ManualSwiper = new Swiper('.manual-swipe', {
        slidesPerView: 2, // 슬라이드 폭 기준으로 자동 계산
        spaceBetween: 16,       // 슬라이드 사이 간격
        speed: 500,
        slidesPerGroup: 1,
        // 동적인 경우나 인터렉션이 따로 있는경우 필요함 아니면 필요없음
        observer: true,
        observeParents: true,     // 슬라이드 간격
        loop: false,
        dynamicBullets: true,
        // 접근성 관련 켜주기
        a11y: {
            enabled: true,
            prevSlideMessage: '이전 슬라이드',
            nextSlideMessage: '다음 슬라이드',
        },
        pagination: {
            el: '.swiper-nav .swiper-pagination',
            //  clickable을 true로 설정하여 불릿이나 페이지네이션에 포커스가 가게 만듦
            clickable: true,
        },
        on: {
            init: function () {
                // 초기화 후 불릿 aria-label 덮어쓰기 조금이라도 늦게 실행해서 덮어 쓸수 있게 사용
                setTimeout(() => {
                    updatePaginationLabels(this);
                }, 100);

                updateAriaHidden();
                updatePaginationInfo(this);
            },
            // 슬라이드가 바꼈을때 
            slideChange: function () {
                updateAriaHidden();
                updatePaginationInfo(this);
                updatePaginationLabels(this);
            },
            // 슬라이드 이동 애니메이션이 끝난 직후
            slideChangeTransitionEnd: function () {
                updateAriaHidden();
                updatePaginationInfo(this);

                const $activeSlide = $('.manual-swipe .swiper-slide').eq(this.activeIndex);
                $activeSlide.find('.swiper-titl').attr('tabindex', '-1').focus();
            },
            // 페이지네이션(불릿)이 갱신될 때
            paginationUpdate: function () {
                updatePaginationInfo(this);
                updatePaginationLabels(this);
            }
        }
    });
}
// 스와이프화면 active 된 요소에 area-hidden 빼주고 나머지 area-hidden걸기
function updateAriaHidden() {
    $('.manual-swipe .swiper-slide').attr('aria-hidden', 'true');
    $('.manual-swipe .swiper-slide-active').attr('aria-hidden', 'false');
}
// 전체 스와이퍼의 길이를 동적으로 구한다음 몇번째 스와이퍼인지 읽게 하기
function updatePaginationInfo(swiper) {
    const current = swiper.realIndex + 1;
    const total = swiper.slides.length;
    $('.swiper-pagination-info').text(`총 ${total}개 슬라이드 중 ${current}번째 슬라이드`);
}
// 불릿이 active된 상황에서 n번째 슬라이드로 이동 선택됨이라는 문구를 전달함
function updatePaginationLabels(swiper) {
    if (!swiper.pagination || !swiper.pagination.bullets) return;

    swiper.pagination.bullets.forEach(function (el, index) {
        const isActive = el.classList.contains('swiper-pagination-bullet-active');
        const label = `${index + 1}번째 슬라이드로 이동` + (isActive ? ', 선택됨' : '');
        el.setAttribute('aria-label', label);
    });
}




