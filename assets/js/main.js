(function($) {
  "use strict";
  


  // owlCarousel
  $(".Partners-slider").owlCarousel({
    loop: true,
    margin: 70,
    items: 4,
    navText: [
      '<i ><img src="assets/img/icon/arrow-left.svg" alt=""></i></i>',
      '<i ><img src="assets/img/icon/arrow-right.svg" alt=""></i></i>'
    ],
    nav: true,
    dots: true,
    responsive: {
      0: {
        items: 2
      },
      767: {
        items: 3
      },
      992: {
        items: 4
      }
    }
  });


  // page Animation
  // AOS.init({
  //   mirror: true,
  //   duration: 1500,
  //   initClassName: 'aos-init',
  //   once: true,
  // });

  // data-aos="fade-up" 
  // data-aos-delay="300" 

 
})(jQuery);
