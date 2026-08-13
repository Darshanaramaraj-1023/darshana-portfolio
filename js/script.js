/* =====================================================
   DARSHANA R — PORTFOLIO JAVASCRIPT
   ===================================================== */


/* =====================================================
   1. THREE.JS 3D HERO
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("three-container");

    if (!container) {
        console.warn("Three.js container #three-container not found.");
        return;
    }

    if (typeof THREE === "undefined") {
        console.warn("Three.js library is not loaded.");
        return;
    }


    /* -------------------------------------------------
       SCENE
    ------------------------------------------------- */

    const scene = new THREE.Scene();


    /* -------------------------------------------------
       CAMERA
    ------------------------------------------------- */

    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );

    camera.position.z = 5;


    /* -------------------------------------------------
       RENDERER
    ------------------------------------------------- */

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);


    /* =================================================
       LIGHTING
       ================================================= */

    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        0.8
    );

    scene.add(ambientLight);


    const pointLight = new THREE.PointLight(
        0x7c3aed,
        2,
        100
    );

    pointLight.position.set(
        2,
        3,
        4
    );

    scene.add(pointLight);


    const pointLight2 = new THREE.PointLight(
        0x06b6d4,
        1.5,
        100
    );

    pointLight2.position.set(
        -3,
        -2,
        2
    );

    scene.add(pointLight2);


    /* =================================================
       MAIN 3D OBJECT
       ================================================= */

    const geometry = new THREE.IcosahedronGeometry(
        1.35,
        2
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0x7c3aed,
        metalness: 0.65,
        roughness: 0.25,
        wireframe: true
    });

    const mainObject = new THREE.Mesh(
        geometry,
        material
    );

    scene.add(mainObject);


    /* =================================================
       INNER OBJECT
       ================================================= */

    const innerGeometry = new THREE.IcosahedronGeometry(
        0.9,
        1
    );

    const innerMaterial = new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        metalness: 0.8,
        roughness: 0.2,
        wireframe: true
    });

    const innerObject = new THREE.Mesh(
        innerGeometry,
        innerMaterial
    );

    scene.add(innerObject);


    /* =================================================
       FLOATING PARTICLES
       ================================================= */

    const particleCount = 350;

    const particleGeometry = new THREE.BufferGeometry();

    const particlePositions = new Float32Array(
        particleCount * 3
    );

    for (let i = 0; i < particleCount * 3; i++) {

        particlePositions[i] =
            (Math.random() - 0.5) * 10;

    }

    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            particlePositions,
            3
        )
    );

    const particleMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.025,
        transparent: true,
        opacity: 0.7
    });

    const particles = new THREE.Points(
        particleGeometry,
        particleMaterial
    );

    scene.add(particles);


    /* =================================================
       MOUSE MOVEMENT
       ================================================= */

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener(
        "mousemove",
        (event) => {

            mouseX =
                (event.clientX / window.innerWidth) - 0.5;

            mouseY =
                (event.clientY / window.innerHeight) - 0.5;

        }
    );


    /* =================================================
       ANIMATION
       ================================================= */

    const clock = new THREE.Clock();

    function animate() {

        requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();


        /* Main object rotation */

        mainObject.rotation.x =
            elapsed * 0.25;

        mainObject.rotation.y =
            elapsed * 0.35;


        /* Inner object rotation */

        innerObject.rotation.x =
            -elapsed * 0.35;

        innerObject.rotation.y =
            -elapsed * 0.25;


        /* Floating movement */

        const floatingY =
            Math.sin(elapsed * 1.2) * 0.08;

        mainObject.position.y =
            floatingY;

        innerObject.position.y =
            floatingY;


        /* Particle rotation */

        particles.rotation.y =
            elapsed * 0.03;


        /* Mouse interaction */

        mainObject.rotation.y +=
            mouseX * 0.25;

        mainObject.rotation.x +=
            mouseY * 0.15;


        renderer.render(
            scene,
            camera
        );

    }

    animate();


    /* =================================================
       RESPONSIVE THREE.JS
       ================================================= */

    function resizeThree() {

        const width =
            container.clientWidth;

        const height =
            container.clientHeight;

        if (width === 0 || height === 0) {
            return;
        }

        camera.aspect =
            width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(
            width,
            height
        );

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

    }

    window.addEventListener(
        "resize",
        resizeThree
    );

    resizeThree();

});


/* =====================================================
   2. SMOOTH SCROLLING
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const links =
            document.querySelectorAll(
                'a[href^="#"]'
            );

        links.forEach(link => {

            link.addEventListener(
                "click",
                function (event) {

                    const targetId =
                        this.getAttribute("href");

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }

                    let target;

                    try {
                        target =
                            document.querySelector(
                                targetId
                            );
                    } catch (error) {
                        return;
                    }

                    if (target) {

                        event.preventDefault();

                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                }
            );

        });

    }
);


/* =====================================================
   3. NAVBAR SCROLL EFFECT
   ===================================================== */

window.addEventListener(
    "scroll",
    () => {

        const navbar =
            document.querySelector(
                ".navbar"
            );

        if (!navbar) {
            return;
        }

        if (window.scrollY > 50) {

            navbar.classList.add(
                "navbar-scrolled"
            );

        } else {

            navbar.classList.remove(
                "navbar-scrolled"
            );

        }

    }
);


/* =====================================================
   4. ACTIVE NAVIGATION LINK
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const sections =
            document.querySelectorAll(
                "section[id]"
            );

        const navLinks =
            document.querySelectorAll(
                '.navbar nav a[href^="#"]'
            );

        if (!sections.length || !navLinks.length) {
            return;
        }


        function updateActiveLink() {

            let currentSection = "";

            sections.forEach(section => {

                const sectionTop =
                    section.offsetTop - 180;

                const sectionHeight =
                    section.offsetHeight;

                if (
                    window.scrollY >= sectionTop &&
                    window.scrollY <
                    sectionTop + sectionHeight
                ) {

                    currentSection =
                        section.getAttribute("id");

                }

            });


            navLinks.forEach(link => {

                link.classList.remove(
                    "active"
                );

                if (
                    link.getAttribute("href") ===
                    "#" + currentSection
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });

        }

        window.addEventListener(
            "scroll",
            updateActiveLink
        );

        updateActiveLink();

    }
);


/* =====================================================
   5. SCROLL REVEAL ANIMATION
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const revealElements =
            document.querySelectorAll(
                ".section, .skill-card, .project-card, .timeline-item, .experience-card"
            );


        if (!revealElements.length) {
            return;
        }


        revealElements.forEach(
            element => {

                element.classList.add(
                    "reveal"
                );

            }
        );


        if ("IntersectionObserver" in window) {

            const observer =
                new IntersectionObserver(
                    (entries) => {

                        entries.forEach(
                            entry => {

                                if (
                                    entry.isIntersecting
                                ) {

                                    entry.target.classList.add(
                                        "reveal-visible"
                                    );

                                    observer.unobserve(
                                        entry.target
                                    );

                                }

                            }
                        );

                    },
                    {
                        threshold: 0.12
                    }
                );


            revealElements.forEach(
                element => {

                    observer.observe(
                        element
                    );

                }
            );

        } else {

            /* Fallback for older browsers */

            revealElements.forEach(
                element => {

                    element.classList.add(
                        "reveal-visible"
                    );

                }
            );

        }

    }
);


/* =====================================================
   6. PROJECT CARD HOVER EFFECT
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const projectCards =
            document.querySelectorAll(
                ".project-card"
            );

        projectCards.forEach(card => {

            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        event.clientX -
                        rect.left;

                    const y =
                        event.clientY -
                        rect.top;

                    const centerX =
                        rect.width / 2;

                    const centerY =
                        rect.height / 2;

                    const rotateX =
                        ((y - centerY) /
                            centerY) *
                        -4;

                    const rotateY =
                        ((x - centerX) /
                            centerX) *
                        4;

                    card.style.transform =
                        `perspective(800px)
                         rotateX(${rotateX}deg)
                         rotateY(${rotateY}deg)
                         translateY(-8px)`;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";

                }
            );

        });

    }
);


/* =====================================================
   7. SKILL CARD HOVER EFFECT
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const skillCards =
            document.querySelectorAll(
                ".skill-card"
            );

        skillCards.forEach(card => {

            card.addEventListener(
                "mouseenter",
                () => {

                    card.classList.add(
                        "skill-hover"
                    );

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.classList.remove(
                        "skill-hover"
                    );

                }
            );

        });

    }
);


/* =====================================================
   8. HERO PROFILE PARALLAX
   ===================================================== */

document.addEventListener(
    "mousemove",
    (event) => {

        const profile =
            document.querySelector(
                ".hero-profile"
            );

        if (!profile) {
            return;
        }


        const x =
            (window.innerWidth / 2 -
                event.clientX) / 60;

        const y =
            (window.innerHeight / 2 -
                event.clientY) / 60;


        profile.style.transform =
            `translate(${x}px, ${y}px)`;

    }
);


/* =====================================================
   9. EMAIL / CONTACT BUTTON
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const emailLinks =
            document.querySelectorAll(
                'a[href^="mailto:"]'
            );

        emailLinks.forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    console.log(
                        "Opening email client..."
                    );

                }
            );

        });

    }
);


/* =====================================================
   10. CURRENT YEAR IN FOOTER
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const footerText =
            document.querySelector(
                "footer p"
            );

        if (footerText) {

            const year =
                new Date().getFullYear();

            footerText.textContent =
                `© ${year} Darshana R. All rights reserved.`;

        }

    }
);


/* =====================================================
   11. CONSOLE MESSAGE
   ===================================================== */

console.log(
    "%cDarshana R | Portfolio",
    "font-size:20px;font-weight:bold;"
);

console.log(
    "%cWelcome to my portfolio 🚀",
    "font-size:14px;"
);