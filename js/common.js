const ot = new Swiper('.ot', {

  slidesPerView: 6,
  spaceBetween: 20,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  
  centeredSlides: true,
  loop: true,
  loopAdditionalSlides: 7, 

  pagination: {
    el: '.slide01 .swiper-pagination',
    clickable : true,
  },

});

const eq = new Swiper('.eq', {

  slidesPerView: 6,
  spaceBetween: 20,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  
  centeredSlides: true,
  loop: true,
  loopAdditionalSlides: 7, 

  pagination: {
    el: '.slide02 .swiper-pagination',
    clickable : true,
  },

});

const ga = new Swiper('.ga', {

  slidesPerView: 6,
  spaceBetween: 20,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  
  centeredSlides: true,
  loop: true,
  loopAdditionalSlides: 7, 

  pagination: {
    el: '.slide03 .swiper-pagination',
    clickable : true,
  },

});

const rv = new Swiper('.rv', {

  slidesPerView: 6,
  spaceBetween: 20,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  centeredSlides: true,
  loop: true,
  loopAdditionalSlides: 7, 

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

});