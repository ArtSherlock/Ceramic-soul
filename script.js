import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";
import JustValidate from "just-validate";

// core version + navigation, pagination modules:
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
// import Swiper and modules styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import "/sass/style.scss";

const burger = document.querySelector(".burger"),
  close = document.querySelector(".header__mob-menu__close"),
  menu = document.querySelector(".header__mob-menu");

burger.addEventListener("click", () => {
  menu.classList.add("header__mob-menu__active");
  document.body.style.overflow = "hidden";
});

close.addEventListener("click", () => {
  menu.classList.remove("header__mob-menu__active");
  document.body.style.overflow = "";
});

try {
  // init Swiper:
  new Swiper(".portfolio__slider", {
    slidesPerView: 1,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".icon-right-open",
      prevEl: ".icon-left-open",
    },
    breakpoints: {
      1200: {
        slidesPerView: 3,
        spaceBetween: 5,
      },
      1920: {
        spaceBetween: 35,
        slidesPerView: 3,
      },
    },

    modules: [Navigation, Pagination],
  });
} catch (e) { }

// try {
//   const tabs = document.querySelectorAll(".catalog__tab");
//   const contents = document.querySelectorAll(".catalog__content-item");

//   tabs.forEach((tab, index) => {
//     tab.addEventListener("click", () => {
//       tabs.forEach((t) => t.classList.remove("catalog__tab--active"));
//       contents.forEach((c) => (c.style.display = "none"));

//       tab.classList.add("catalog__tab--active");
//       contents[index].style.display = "block";
//     });
//   });

//   contents.forEach((c, i) => (c.style.display = i === 0 ? "block" : "none"));
// } catch (e) {}

try {
  const validator = new JustValidate("form");

  validator
    .addField("#name", [
      {
        rule: "required",
        errorMessage: "Please, fill out your name",
      },
      {
        rule: "minLength",
        value: 3,
        errorMessage: "Minimun three char",
      },
    ])

    .addField("#email", [
      {
        rule: "required",
      },
      {
        rule: "email",
      },
    ])

    .addField(
      "#question",
      [
        {
          rule: "required",
        },
        {
          rule: "minLength",
          value: 5,
        },
      ],
      {
        errorsContainer: document
          .querySelector("#questions")
          .parentElement.querySelector(".error-message"),
      }
    )

    .addField(
      "#checkbox",
      [
        {
          rule: "required",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#questions")
          .parentElement.parentElement.querySelector(".checkbox-error-message"),
      }
    );
  
 }
catch (e) { }

try {
  const validatorFooter = new JustValidate(".footer-form");

  validatorFooter
    .addField(
      "#footer-email",
      [
        {
          rule: "required",
        },
        {
          rule: "email",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#footer-email")
          .parentElement.querySelector(".email-error-message"),
      }
  )
    
    .addField(
      "#checkbox-footer",
      [
        {
          rule: "required",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#checkbox-footer")
          .parentElement.parentElement.querySelector(".check-error-message"),
      }
  )
    
    .onSuccess((event) => {
      const form = event.currentTarget;
      const formData = new FormData(form);

      fetch("https://httpbin.org/post", {
        method: "POST",
        body: formData,
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Success", data);
          form.reset();
        });
    });
} catch (e) {}



