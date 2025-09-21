gsap.registerPlugin(ScrollTrigger);

gsap.from(".title", {
    scrollTrigger: {
    trigger: ".title-container",
    start: "top 80%",
    },
    opacity: 0,
    y: -50,
    duration: 1
});

gsap.from(".title p", {
    scrollTrigger: {
    trigger: ".title-container",
    start: "top 80%",
    },
    opacity: 0,
    y: 50,
    duration: 1
});

gsap.from(".about-title", {
    scrollTrigger: {
    trigger: ".about-container",
    start: "top 80%",
    },
    opacity: 0,
    x: -100,
    duration: 1
});

gsap.from(".about-text", {
    scrollTrigger: {
    trigger: ".about-text",
    start: "top 80%",
    },
    opacity: 0,
    x: 100,
    duration: 1
});

gsap.from(".products-title", {
    scrollTrigger: {
    trigger: ".products-container",
    start: "top 80%",
    },
    opacity: 0,
    y: -50,
    duration: 1
});

gsap.from(".gallery-title", {
    scrollTrigger: {
    trigger: ".gallery-container",
    start: "top 80%",
    },
    opacity: 0,
    y: -50,
    duration: 1
});

gsap.from("form", {
    scrollTrigger: {
    trigger: ".contact-container",
    start: "top 80%",
    },
    opacity: 0,
    y: 100,
    duration: 1
});
