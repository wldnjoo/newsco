$(document).ready(function () {
  var swiper = new Swiper(".product", {
    slidesPerView: 1,
    spaceBetween: 10,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    loop: true,
    navigation: {
      prevEl: "#main_01 .swiper-button-prev",
      nextEl: "#main_01 .swiper-button-next",
    },
    breakpoints: {
      600: {
        slidesPerView: 2,
        spaceBetween: 10
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30
      }
    }
  });
  var swiper = new Swiper(".install", {
    slidesPerView: 1,
    spaceBetween: 10,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    loop: true,
    navigation: {
      prevEl: "#main_04 .swiper-button-prev",
      nextEl: "#main_04 .swiper-button-next",
    },
    breakpoints: {
      790: {
        slidesPerView: 2,
        spaceBetween: 10
      },
      1080: {
        slidesPerView: 2,
        spaceBetween: 30
      }
    }
  });

  $("#main_03 .indust li").mouseover(function(){
    if (window.innerWidth > 1080) {
      $(this).addClass("big").siblings().addClass("small");
    }
  });

  $("#main_03 .indust li").mouseleave(function(){
    if (window.innerWidth > 1080) {
      $("#main_03 .indust li").removeClass("big small");
    }
  });
});




jQuery(function ($) {



  //main_02 매장안내
  $(".store_slick").slick({
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    dots: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    speed: 2000,
    swipeToSlide: false
  });


  //main_03 스크롤시 올라가는 애니메이션
  const sec2 = document.querySelector("#sec_2"); // 반복해서 querySelector 안 쓰지 않기

  window.addEventListener("scroll", () => {
    if (!sec2) return;
    const sec2Top = sec2.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // 화면의 70% 지점보다 #sec_2가 위로 올라오면
    if (sec2Top < windowHeight * 0.7) {
      // 이미 붙어있으면 다시 붙이지 않음 → 불필요한 리렌더 방지
      if (!sec2.classList.contains("up")) {
        sec2.classList.add("up"); // 올라갈 때 animation 실행
      }
    } else {
      // 위로 올라가면 초기화 → transition으로 부드럽게 원위치
      if (sec2.classList.contains("up")) {
        sec2.classList.remove("up");
      }
    }
  });



  const sec3 = document.querySelector("#sec_3");

  window.addEventListener("scroll", () => {
    if (!sec3) return;
    const sec3Top = sec3.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sec3Top < windowHeight * 0.7) {
      sec3.classList.add("up");   // 보이면 애니메이션 실행
    } else {
      sec3.classList.remove("up"); // 다시 위로 올라가면 초기화
    }
  });


  /***********************************************/
  /* TABS */
  /***********************************************/
  function pibs_tabs(el) {
    $(el + ' > div > div').hide();
    $(el + ' > div > div:first').show();
    $(el + ' > ul > li:first').addClass('active');

    $(el + ' > ul li a').click(function () {
      $(el + ' > ul li').removeClass('active');
      $(this).parent().addClass('active');
      var currentTab = $(this).attr('href');
      $(el + ' > div > div').hide();
      $(currentTab).show();
      return false;
    });
  }
  //Init
  pibs_tabs('#tabs_container');


  /***********************************************/
  /* PIBS CONTENT SLIDER */
  /***********************************************/
  //initialize
  var slider_width = $('#pibs_slider').width();
  var first_slide_height = $('#pibs_slides_wrap > div:first-child').height();
  var slider_length = $('#pibs_slides_wrap > div').length;

  $('#pibs_slides_wrap').width(slider_width * slider_length);
  $('#pibs_slider').css({ overflow: 'hidden' });
  $('#pibs_slides_wrap').css({ position: 'absolute' });
  $('#pibs_slides_wrap > div').css({
    float: 'left',
    width: slider_width
  });

  //define slider height
  $('#pibs_slider').height(first_slide_height);

  //menu onClick event
  $('#pibs_slider_menu a').click(function (e) {
    e.preventDefault();

    var target_index = $('#pibs_slider_menu a').index(this);
    var target_height = $('#pibs_slides_wrap > div:eq(' + target_index + ')').height();
    var offset = slider_width * target_index;

    //slide
    $('#pibs_slides_wrap').stop().animate({ left: -offset }, 500, 'easeOutCubic');

    //change the height
    $('#pibs_slider').stop().animate({ height: target_height }, 500, 'easeOutExpo');

    //add and remove current "class"
    $('#pibs_slider_menu a').removeClass('current');
    $(this).addClass('current');
  });




  /***********************************************/
  /* Open link in a popup if not fancy box */
  /***********************************************/

  $('.quick_book a:not(.fancybox)').click(function () {
    var url = $(this).attr('href');
    window.open(url, '', 'width=1024,height=768,toolbar=0,menubar=0,location=0,status=0,scrollbars=1,resizable=1,left=0,top=0');
    return false;
  });

  $('.fancy_book a:not(.fancybox)').click(function () {
    var url = $(this).attr('href');
    window.open(url, '', 'width=1024,height=768,toolbar=0,menubar=0,location=0,status=0,scrollbars=1,resizable=1,left=0,top=0');
    return false;
  });

  //신규제품 탭
  $('ul.tabs li').click(function () {
    var tab_id = $(this).attr('data-tab');

    $('ul.tabs li').removeClass('current');
    $('.tab-content').removeClass('current');

    $(this).addClass('current');
    $("#" + tab_id).addClass('current');
  })

  /* 1 */
  $(window).scroll(function () {
    /* 2 */
    $('.hideme').each(function (i) {
      var bottom_of_object = $(this).offset().top + $(this).outerHeight();
      var bottom_of_window = $(window).scrollTop() + $(window).height();
      /* 3 */
      if (bottom_of_window > bottom_of_object / 2) {
        $(this).animate({ 'opacity': '1' }, 1000);
      }
    });
  });
}); //End jQuery

