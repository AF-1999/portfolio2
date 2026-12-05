$(document).ready(function() {
    $('#burger').click(function() {
        $(this).toggleClass('active');
        $('#menu').toggleClass('active');
    });

    const $track = $('.skills__list');
    const $container = $('.skills__container');

    if ($track.length === 0) {
        console.error("Элемент .skills__list не найден!");
        return;
    }

    let $originalItems = $track.children().clone();
    $track.prepend($originalItems);

    // --- ФИКС: считаем ширину только оригиналов ---
    let totalWidth = 0;
    const totalChildren = $track.children().length / 2;
    $track.children().each(function(index) {
        if (index < totalChildren) {
            totalWidth += $(this).outerWidth(true);
        }
    });
    const originalItemsWidth = totalWidth;

    let position = 0;
    const speed = 2;
    let isAnimating = true;
    let animationFrameId = null;

    function animate() {
        if (!isAnimating) return;
        position += speed;
        if (position >= originalItemsWidth) position = 0;
        $track.css('transform', `translateX(${position}px)`);
        animationFrameId = requestAnimationFrame(animate);
    }
    animate();

    $container.on('mouseenter', function() {
        isAnimating = false;
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }).on('mouseleave', function() {
        if (!isAnimating) {
            isAnimating = true;
            animate();
        }
    });

    $(".portfolio__btn1").on("click", function(){
        $(".portfolio__list-develop").css("display" , "grid");
        $(".portfolio__list-design").css("display" , "none");
        $(".portfolio__circle1").removeClass("portfolio__circle--transparant");
        $(".portfolio__circle2").addClass("portfolio__circle--transparant");
    });

    $(".portfolio__btn2").on("click", function(){
            $(".portfolio__list-develop").css("display" , "none");
            $(".portfolio__list-design").css("display" , "grid");
            $(".portfolio__circle1").addClass("portfolio__circle--transparant");
            $(".portfolio__circle2").removeClass("portfolio__circle--transparant");
        });

$(document).ready(function() {
    let isAnimating = true;
    let $container = $('.portfolio__container-img1');
    let $image = $('.portfolio__img1');

    function autoScroll1() {
        if (!isAnimating) return; // Если анимация остановлена — выходим

        let scrollHeight = $image.height() - $container.height();

        $container.animate({ scrollTop: scrollHeight }, 15000, 'linear', function() {
            if (!isAnimating) return; // Проверка перед возвратом
            $container.animate({ scrollTop: 0 }, 15000, 'linear', function() {
                if (!isAnimating) return; // Проверка перед рекурсией
                autoScroll1();
            });
        });
    }

    // Запускаем анимацию
    autoScroll1();

    // Останавливаем при наведении на контейнер
    $container.on('mouseenter', function() {
        isAnimating = false;
        $container.stop(true); // Останавливаем текущую анимацию
    });

    // Возобновляем при уходе мыши
    $container.on('mouseleave', function() {
        if (!isAnimating) {
            isAnimating = true;
            autoScroll1(); // Запускаем заново
        }
    });
});
    $(document).ready(function() {
    let isAnimating = true;
    let $container = $('.portfolio__container-img2');
    let $image = $('.portfolio__img2');

    function autoScroll2() {
        if (!isAnimating) return; // Если анимация остановлена — выходим

        let scrollHeight = $image.height() - $container.height();

        $container.animate({ scrollTop: scrollHeight }, 15000, 'linear', function() {
            if (!isAnimating) return; // Проверка перед возвратом
            $container.animate({ scrollTop: 0 }, 15000, 'linear', function() {
                if (!isAnimating) return; // Проверка перед рекурсией
                autoScroll2();
            });
        });
    }

    // Запускаем анимацию
    autoScroll2();

    // Останавливаем при наведении на контейнер
    $container.on('mouseenter', function() {
        isAnimating = false;
        $container.stop(true); // Останавливаем текущую анимацию
    });

    // Возобновляем при уходе мыши
    $container.on('mouseleave', function() {
        if (!isAnimating) {
            isAnimating = true;
            autoScroll2(); // Запускаем заново
        }
    });
});

   $(document).ready(function() {
    let isAnimating = true;
    let $container = $('.portfolio__container-img3');
    let $image = $('.portfolio__img3');

    function autoScroll3() {
        if (!isAnimating) return; // Если анимация остановлена — выходим

        let scrollHeight = $image.height() - $container.height();

        $container.animate({ scrollTop: scrollHeight }, 15000, 'linear', function() {
            if (!isAnimating) return; // Проверка перед возвратом
            $container.animate({ scrollTop: 0 }, 15000, 'linear', function() {
                if (!isAnimating) return; // Проверка перед рекурсией
                autoScroll3();
            });
        });
    }

    // Запускаем анимацию
    autoScroll3();

    // Останавливаем при наведении на контейнер
    $container.on('mouseenter', function() {
        isAnimating = false;
        $container.stop(true); // Останавливаем текущую анимацию
    });

    // Возобновляем при уходе мыши
    $container.on('mouseleave', function() {
        if (!isAnimating) {
            isAnimating = true;
            autoScroll3(); // Запускаем заново
        }
    });
});
});






 