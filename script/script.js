$(document).ready(function() {
    $('#burger').click(function() {
        $(this).toggleClass('active');
        $('#menu').toggleClass('active');
    });

    $(window).on('scroll', function() {
        $('#burger').removeClass('active')
        $('#menu').removeClass('active')
    })

    const $track = $('.skills__list');
    const $container = $('.skills__container');

    if ($track.length === 0) {
        console.error("Элемент .skills__list не найден!");
        return;
    }

    let $originalItems = $track.children().clone();
    $track.prepend($originalItems);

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
        if (!isAnimating) return; 

        let scrollHeight = $image.height() - $container.height();

        $container.animate({ scrollTop: scrollHeight }, 15000, 'linear', function() {
            if (!isAnimating) return; 
            $container.animate({ scrollTop: 0 }, 15000, 'linear', function() {
                if (!isAnimating) return; 
                autoScroll1();
            });
        });
    }

    autoScroll1();

    $container.on('mouseenter', function() {
        isAnimating = false;
        $container.stop(true); 
    });

    $container.on('mouseleave', function() {
        if (!isAnimating) {
            isAnimating = true;
            autoScroll1(); 
        }
    });
});
    $(document).ready(function() {
    let isAnimating = true;
    let $container = $('.portfolio__container-img2');
    let $image = $('.portfolio__img2');

    function autoScroll2() {
        if (!isAnimating) return; 

        let scrollHeight = $image.height() - $container.height();

        $container.animate({ scrollTop: scrollHeight }, 15000, 'linear', function() {
            if (!isAnimating) return; 
            $container.animate({ scrollTop: 0 }, 15000, 'linear', function() {
                if (!isAnimating) return; 
                autoScroll2();
            });
        });
    }

    autoScroll2();

    $container.on('mouseenter', function() {
        isAnimating = false;
    });

    $container.on('mouseleave', function() {
        if (!isAnimating) {
            isAnimating = true;
            autoScroll2(); 
        }
    });
});

   $(document).ready(function() {
    let isAnimating = true;
    let $container = $('.portfolio__container-img3');
    let $image = $('.portfolio__img3');

    function autoScroll3() {
        if (!isAnimating) return; 

        let scrollHeight = $image.height() - $container.height();

        $container.animate({ scrollTop: scrollHeight }, 15000, 'linear', function() {
            if (!isAnimating) return; 
            $container.animate({ scrollTop: 0 }, 15000, 'linear', function() {
                if (!isAnimating) return; 
                autoScroll3();
            });
        });
    }

    autoScroll3();

    $container.on('mouseenter', function() {
        isAnimating = false;
        $container.stop(true); 
    });

    
    $container.on('mouseleave', function() {
        if (!isAnimating) {
            isAnimating = true;
            autoScroll3(); 
        }
    });
});
});






 