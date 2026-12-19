import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

new Swiper('.mySwiper', {
  modules: [Navigation, Pagination, Autoplay, A11y],
  speed: 600,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  autoplay: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : {
    delay: 6000,
    disableOnInteraction: true,
    reverseDirection: true,
  },
  a11y: {
    prevSlideMessage: 'اسلاید قبلی',
    nextSlideMessage: 'اسلاید بعدی',
    paginationBulletMessage: 'رفتن به اسلاید {{index}}',
  },
});

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    const search = document.querySelector(
      window.matchMedia('(min-width: 1024px)').matches
        ? '#site-search'
        : '#site-search-mobile',
    );
    if (search) {
      event.preventDefault();
      search.focus();
    }
  }
});
