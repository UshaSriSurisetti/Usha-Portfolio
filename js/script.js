// 1. EXPLORER NAVIGATION

const fileLinks = document.querySelectorAll(".file-link[data-section]");

const sections = document.querySelectorAll(".portfolio-section,.project-card");

const activeTab = document.getElementById("active-tab-name");

const breadcrumb = document.getElementById("breadcrumb-name");


fileLinks.forEach(link => {

    link.addEventListener("click", function () {

        const sectionId = this.dataset.section;

        const target = document.getElementById(sectionId);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// 2. ACTIVE FILE HIGHLIGHTING

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const sectionId = entry.target.id;

            fileLinks.forEach(link => {

                link.classList.remove("active");

                if (link.dataset.section === sectionId) {

                    link.classList.add("active");

                    const fileName = link.textContent.trim();

                    activeTab.textContent = fileName;

                    breadcrumb.textContent = fileName;

                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -55% 0px"
});


sections.forEach(section => {
    observer.observe(section);
});


// 3. TYPING ANIMATION

const typingElement = document.getElementById("typing-text");

const words = [
    "Computer Science Student",
    "Aspiring Software Developer",
    "Web Development Enthusiast"
];

let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


function typingAnimation() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentWord.length) {

            deleting = true;

            setTimeout(typingAnimation, 1200);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(typingAnimation, deleting ? 45 : 90);

}

typingAnimation();


// 4. SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(".portfolio-section, .project-card")
    .forEach(element => {

        revealObserver.observe(element);

    });


// 5. BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.id = "back-to-top";

backToTop.textContent = "↑ Top";

document.body.appendChild(backToTop);


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});


backToTop.addEventListener("click", function () {

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });

});