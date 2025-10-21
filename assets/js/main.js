//>> Main Menu <<//
//menu header bar
$(".header-bar").on("click", function (e) {
    $(".main-menu, .header-bar").toggleClass("active");
});
$(".main-menu li a").on("click", function (e) {
    var element = $(this).parent("li");
    if (element.hasClass("open")) {
        element.removeClass("open");
        element.find("li").removeClass("open");
        element.find("ul").slideUp(300, "swing");
    } else {
        element.addClass("open");
        element.children("ul").slideDown(300, "swing");
        element.siblings("li").children("ul").slideUp(300, "swing");
        element.siblings("li").removeClass("open");
        element.siblings("li").find("li").removeClass("open");
        element.siblings("li").find("ul").slideUp(300, "swing");
    }
});
//menu header bar
//menu top fixed bar
var fixed_top = $(".header-section");
$(window).on("scroll", function () {
  if ($(this).scrollTop() > 220) {
      fixed_top.addClass("menu-fixed animated fadeInDown");
      fixed_top.removeClass("slideInUp");
      $("body").addClass("body-padding");
  } else {
      fixed_top.removeClass("menu-fixed fadeInDown");
      fixed_top.addClass("slideInUp");
      $("body").removeClass("body-padding");
  }
});
//menu top fixed bar
"user strict";
//>> Main Menu <<//
//search-area-start-here
var $searchWrap = $(".search-wrap");
var $navSearch = $(".nav-search");
var $searchClose = $("#search-close");

$(".search-trigger").on("click", function (e) {
    e.preventDefault();
    $searchWrap.animate({ opacity: "toggle" }, 500);
    $navSearch.add($searchClose).addClass("open");
});

$(".search-close").on("click", function (e) {
    e.preventDefault();
    $searchWrap.animate({ opacity: "toggle" }, 500);
    $navSearch.add($searchClose).removeClass("open");
});

function closeSearch() {
    $searchWrap.fadeOut(200);
    $navSearch.add($searchClose).removeClass("open");
}

$(document.body).on("click", function (e) {
    closeSearch();
});

$(".search-trigger, .main-search-input").on("click", function (e) {
    e.stopPropagation();
});
//search-area-end-here//
//--Odometer--
$(".odometer-item").each(function () {
    $(this).isInViewport(function (status) {
        if (status === "entered") {
            for (
                var i = 0;
                i < document.querySelectorAll(".odometer").length;
                i++
            ) {
                var el = document.querySelectorAll(".odometer")[i];
                el.innerHTML = el.getAttribute("data-odometer-final");
            }
        }
    });
});
//--Odometer--
// wow animation
new WOW().init();
///============= Scroll To Top =============\\\
let calcScrollValue = () => {
    let scrollProgress = document.getElementById("progress");
    let progressValue = document.getElementById("valu");
    let pos = document.documentElement.scrollTop;
    let calcHeight =
    document.documentElement.scrollHeight - 
    document.documentElement.clientHeight;
    let scrollValue = Math.round((pos * 250) / calcHeight);
    
    if (pos > 250){
        scrollProgress.style.display = "grid";
    } else{
        scrollProgress.style.display = "none";
    }
    scrollProgress.addEventListener("click", () => {
        document.documentElement.scrollTop = 0;
    }); 
};
window.onscroll = calcScrollValue;
window.onload = calcScrollValue;
/*-- Scroll Top Bottom End--*/
/*---------- testi Section ----------*/
var swiper = new Swiper(".testi-slider", {
    spaceBetween: 30,
    speed: 1000,
    loop: true,
    autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    },
    pagination: {
        el: ".dot",
        clickable: true,
    },
  breakpoints: {
    575: {
        slidesPerView: 1,
    },
    992: {
        slidesPerView: 2,
    },
  },
  });
  var swiper = new Swiper(".testi-slider-1", {
    spaceBetween: 30,
    speed: 1000,
    loop: true,
    autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    },
    pagination: {
        el: ".dot",
        clickable: true,
    },
  breakpoints: {
    575: {
        slidesPerView: 1,
    },
    992: {
        slidesPerView: 3,
    },
  },
  });
  
  /*---------- testi  Section ----------*/

 /*---------- popular-card  Section ----------*/
 var swiper = new Swiper(".popular-card", {
    spaceBetween: 30,
    speed: 1000,
    loop: true,
    autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    },
    pagination: {
        el: ".dot",
        clickable: true,
    },
  breakpoints: {
    575: {
        slidesPerView: 1,
    },
    768: {
        slidesPerView: 2,
    },
    992: {
        slidesPerView: 3,
    },
  },
  });
  /*---------- popular-card  Section ----------*/


/*---------- tab Section ----------*/
$(document).ready(function(){
	
	$('ul.tabs li').click(function(){
		var tab_id = $(this).attr('data-tab');

		$('ul.tabs li').removeClass('current');
		$('.tab-content').removeClass('current');

		$(this).addClass('current');
		$("#"+tab_id).addClass('current');
	})

});
/*---------- tab Section ----------*/
// cart
let quantity = 0;
let price = 0;
$(".cart-item-quantity-amount, .product-quant").html(quantity);
$(".total-price, .product-pri").html(price.toFixed(2));
$(".cart-increment, .cart-incre").on("click", function() {
    if (quantity <= 4) {
        quantity++;
        $(".cart-item-quantity-amount, .product-quant").html(quantity);
        var basePrice = $(".base-price, .base-pri").text();
        $(".total-price, .product-pri").html((basePrice * quantity).toFixed(2));
    }
});

$(".cart-decrement, .cart-decre").on("click", function() {
    if (quantity >= 1) {
        quantity--;
        $(".cart-item-quantity-amount, .product-quant").html(quantity);
        var basePrice = $(".base-price, .base-pri").text();
        $(".total-price, .product-pri").html((basePrice * quantity).toFixed(2));
    }
});

$(".cart-item-remove>a").on("click", function() {
    $(this).closest(".cart-item").hide(300);
});
// cart
/**
 * Progress bar animation by Hakan Havutcuoglu
 * https://codepen.io/havutcuoglu/pen/abMdvoq
 * This notice MUST stay intact in JS files and SCRIPT tags for free and legal usege.
 */
$(document).ready(function(){
	progress_bar();
});
function progress_bar() {
	var speed = 30;
	var items = $('.progress_bar').find('.progress_bar_item');
	
    items.each(function() {
        var item = $(this).find('.progress');
        var itemValue = item.data('progress');
        var i = 0;
        var value = $(this);
		
        var count = setInterval(function(){
            if(i <= itemValue) {
                var iStr = i.toString();
                item.css({
                    'width': iStr+'%'
                });
                value.find('.item_value').html(iStr +'%');
            }
            else {
                clearInterval(count);
            }
            i++;
        },speed);
    });
}

function loader() {
    $(window).on('load', function() {
        // Animate loader off screen
        $(".preloader").addClass('loaded');
        $(".preloader").delay(600).fadeOut();
    });
}

loader();

