gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);



// Smooth scrolling
ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 1.2,
    effects: true,
    smoothTouch: 0.1
});

// Replay Timeline (Only Intro Animations)
let masterL = gsap.timeline({ paused: true });

masterL.from(".panel1 h1, .panel1 p", {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power2.out"
})
.from(".pin-title", {
    y: 50,
    opacity: 0,
    duration: 1
})
.from(".pin-text", {
    y: 50,
    opacity: 0,
    duration: 1
})
.from(".pin-btn", {
    scale: 0,
    opacity: 0,
    duration: 0.5
})
gsap.from(".parallax-text", {
    y: 100,
    opacity: 0,
    scrollTrigger: {
        trigger: ".panel3",
        start: "top 80%",
        end: "bottom top",
        scrub: true
    }
});


// Scroll Animations (Independent from Replay)
gsap.timeline({
    scrollTrigger: {
        trigger: ".panel2",
        start: "top top",
        end: "+=100%",
        scrub: true,
        pin: true
    }
});

gsap.to(".background", {
    y: "-30%",
    scrollTrigger: {
        trigger: ".panel3",
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});


const sections = gsap.utils.toArray(".panel");
// Replay Button
document.querySelector(".restart").addEventListener("click", () => {
    masterL.restart();
});
