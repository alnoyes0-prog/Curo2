const burgerBtn = document.querySelector('.burger__btn');
const nav = document.querySelector('.nav');
const navItems = document.querySelectorAll('.nav__item');
const navActive = document.querySelectorAll('.nav__active');
const headerLogo = document.querySelectorAll('.logo');



burgerBtn.addEventListener('click', () => {
  nav.classList.toggle('nav__active');
  burgerBtn.classList.toggle('burger__btn-active');
  document.body.classList.toggle('no-scroll');

  headerLogo.forEach(item => {
    item.classList.toggle('logo__hidden');
  })
})

navItems.forEach(item => {
  item.addEventListener('click', () => {
    nav.classList.toggle('nav__active');
    burgerBtn.classList.toggle('burger__btn-active');
    document.body.classList.remove('no-scroll');
  });
})

const year = document.querySelector('.year');
const thisYear = new Date().getFullYear();
year.textContent = thisYear;



document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider__wrapp");
  if (!slider) return; // ❗ Если слайдера нет, сразу выходим

  const track = slider.querySelector(".slider__track");
  const slides = slider.querySelectorAll(".slide");
  const prevBtn = slider.querySelector(".prev");
  const nextBtn = slider.querySelector(".next");

  if (!track || slides.length === 0) return; // ❗ Доп. проверка

  let index = 1;
  let isMoving = false;
  let autoPlayInterval;

  // Клонируем первый и последний слайды
  const firstClone = slides[0].cloneNode(true);
  const lastClone = slides[slides.length - 1].cloneNode(true);
  firstClone.classList.add("clone");
  lastClone.classList.add("clone");

  track.appendChild(firstClone);
  track.insertBefore(lastClone, slides[0]);

  const allSlides = slider.querySelectorAll(".slide");

  // Функция для вычисления ширины и смещения
  const getSlideWidth = () => allSlides[0].clientWidth;

  let slideWidth = getSlideWidth();
  track.style.transform = `translateX(-${slideWidth * index}px)`;

  function updateSlider() {
    if (isMoving) return;
    isMoving = true;
    track.style.transition = "transform 0.4s ease-in-out";
    track.style.transform = `translateX(-${slideWidth * index}px)`;
  }

  track.addEventListener("transitionend", () => {
    if (allSlides[index].classList.contains("clone")) {
      track.style.transition = "none";
      if (index === 0) {
        index = allSlides.length - 2;
      } else if (index === allSlides.length - 1) {
        index = 1;
      }
      track.style.transform = `translateX(-${slideWidth * index}px)`;
    }
    isMoving = false;
  });

  // Кнопки навигации
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (isMoving) return;
      if (index >= allSlides.length - 1) return;
      index++;
      updateSlider();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (isMoving) return;
      if (index <= 0) return;
      index--;
      updateSlider();
    });
  }

  // Swipe (для мобильных)
  let startX = 0;
  let endX = 0;

  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    if (isMoving) return; // защита от повторных свайпов
    if (startX > endX + 50) {
      index++;
      updateSlider();
    } else if (startX < endX - 50) {
      index--;
      updateSlider();
    }
  });

  // Автопрокрутка
  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      if (isMoving) return;
      index++;
      updateSlider();
    }, 4000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  slider.addEventListener("mouseenter", stopAutoPlay);
  slider.addEventListener("mouseleave", startAutoPlay);

  // Обработка изменения размера окна
  window.addEventListener("resize", () => {
    slideWidth = getSlideWidth();
    track.style.transition = "none";
    track.style.transform = `translateX(-${slideWidth * index}px)`;
  });

  startAutoPlay();
});
