
console.log("JavaScript読み込み成功！");

$(function () {

    // ========================================
    // スクロールフェードイン
    // ========================================

    function fadeIn() {

        $(".fadeIn").each(function () {

            let distance = $(this).offset().top;
            let scroll = $(window).scrollTop();
            let windowHeight = $(window).height();

            if (scroll > distance - windowHeight + 50) {
                $(this).addClass("up");
            }

        });

    }

    // スクロール時
    $(window).on("scroll resize", fadeIn);

    // ページ読み込み時
    fadeIn();


    // ========================================
    // 商品スライダー
    // ========================================

    if ($(".products-grid").length && $.fn.slick) {

        $(".products-grid").slick({

            infinite: true,

            slidesToShow: 3,
            slidesToScroll: 1,

            centerMode: true,
            centerPadding: "0px",

            autoplay: true,
            autoplaySpeed: 2500,
            speed: 700,

            dots: true,
            arrows: false,

            pauseOnHover: false,
            pauseOnFocus: false,

            responsive: [

                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                        centerMode: true,
                        centerPadding: "0px"
                    }
                },

                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: true,
                        centerPadding: "0px"
                    }
                }

            ]

        });

    }

});


// ========================================
// 商品カテゴリー絞り込み
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const categoryButtons = document.querySelectorAll(".category-item");
    const productCards = document.querySelectorAll(".shop-product-card");
    const productsCount = document.querySelector(".products-count");

    // storeページ以外では処理しない
    if (!categoryButtons.length || !productCards.length) return;

    categoryButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.category;
            let visibleCount = 0;

            // ボタンの選択状態
            categoryButtons.forEach((item) => {

                item.classList.remove("is-active");
                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("is-active");
            button.setAttribute("aria-pressed", "true");


            // 商品の表示・非表示
            productCards.forEach((card) => {

                const isVisible =
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory;

                card.hidden = !isVisible;

                if (isVisible) {

                    visibleCount++;
                    card.classList.add("up");

                }

            });


            // 商品数の更新
            if (productsCount) {

                productsCount.textContent = `全${visibleCount}商品`;

            }

        });

    });

});
