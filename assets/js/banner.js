let banner = async () => {
  try {
    let data = await fetch(
      "https://raw.githubusercontent.com/shadi-mohaddesi/project.db/refs/heads/main/db.json"
    );
    let res = await data.json();
    let slide = res.banner.map((item) => {
      return `
        <div class="swiper-slide">
            <img src="${item.url + item.id}" alt="${item.alt}">
          </div>
          `;
    });
    document.querySelector(".banner .swiper-wrapper").insertAdjacentHTML("afterbegin",slide.join(""))


    var swiper = new Swiper(".banner_slider", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });


  } catch (error) {
    console.log(error.message);
  }
};

export default banner;