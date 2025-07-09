    import React, { useState, useEffect, useRef } from "react";
    import "./ProjectsSection.css";
    import ProjectModal from "./ProjectModal";
    import { gsap } from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";

    gsap.registerPlugin(ScrollTrigger);

    const projects = [
    {
        id: 1,
        title: "Trip Trek Mobile App",
        subtitle: "A mobile travel planner app with journaling and booking features.",
        github: "https://github.com/HongBunpheng/Trip-Trek-mobile-.git",
        images: [
            { src: "/images/triptrek-mobile/1tm.png", label: "Home Screen" },
            { src: "/images/triptrek-mobile/3tm.png", label: "Welcome Screen" },
            { src: "/images/triptrek-mobile/2tm.png", label: "Logic Screen" },
            { src: "/images/triptrek-mobile/4tm.png", label: "Places list screen" },
            { src: "/images/triptrek-mobile/5tm.png", label: "Places details screen" },
            { src: "/images/triptrek-mobile/6tm.png", label: "Rating screen" },
            { src: "/images/triptrek-mobile/7tm.png", label: "Journal screen" },
            { src: "/images/triptrek-mobile/8tm.png", label: "Budget screen" },
        ]
    },
    {
        id: 2,
        title: "Trip Trek Web",
        subtitle: "A full-stack travel web app with Laravel backend and Vue frontend.",
        github: "https://github.com/HongBunpheng/IP-II-project.git",
        github2: "https://github.com/HongBunpheng/IP-II-project-Backend.git",
        images: [
            { src: "/images/triptrek-web/tw1.png", label: "Home Page#1" },
            { src: "/images/triptrek-web/tw2.png", label: "Home Page#2" },
            { src: "/images/triptrek-web/tw3.png", label: "Home Page#3" },
            { src: "/images/triptrek-web/tw4.png", label: "Home Page#4" },
            { src: "/images/triptrek-web/tw5.png", label: "Home Page#5" },
            { src: "/images/triptrek-web/tw9.png", label: "Game Page" },
            { src: "/images/triptrek-web/tw6.png", label: "Explore Page" },
            { src: "/images/triptrek-web/tw7.png", label: "Journal Page" },
            { src: "/images/triptrek-web/tw8.png", label: "Budget Page" },
        ]
    },
    {
        id: 3,
        title: "Product CRUD Mobile App",
        subtitle: "Mobile app to manage products with create, read, update, and delete.",
        github: "https://github.com/HongBunpheng/Flutter-Product-CRUD.git",
        images: [
            { src: "/images/product-crud-mobile/1pcm.png", label: "Home Screen" },
            { src: "/images/product-crud-mobile/2pcm.png", label: "Add Product Screen" },
            { src: "/images/product-crud-mobile/3pcm.png", label: "Edit Product Screen" },
            { src: "/images/product-crud-mobile/4pcm.png", label: "Sort By feature" },
            { src: "/images/product-crud-mobile/5pcm.png", label: "Pull to refresh feature" },
            { src: "/images/product-crud-mobile/6pcm.png", label: "Delete Product Confirmation" },
        ]
    },
    {
        id: 4,
        title: "Jai Adventure Game",
        subtitle: "2D adventure game built with Java and Object-Oriented Programming.",
        github: "https://github.com/HongBunpheng/Jai-Advanture.git",
        images: [
            { src: "/images/jai-adventure-game/jai1.png", label: "Level1 #1" },
            { src: "/images/jai-adventure-game/jai2.png", label: "Level1 #1" },
            { src: "/images/jai-adventure-game/jai3.png", label: "Level2 #2" },
            { src: "/images/jai-adventure-game/jai4.png", label: "Level2 #2" },
            
        ]
    },
    {
        id: 5,
        title: "E-commerce Web",
        subtitle: "An online skincare store built with HTML/CSS and PHP.",
        github: "https://github.com/HongBunpheng/E-commerce.git",
        images: [
            { src: "/images/e-commerce-web/1ecw.png", label: "Home Page #1" },
            { src: "/images/e-commerce-web/2ecw.png", label: "Home Page #2" },
        ]
    },
    {
        id: 6,
        title: "The Text-Board",
        subtitle: "A note-taking and sharing application.",
        github: "https://github.com/HongBunpheng/The-Text-Board.git",
        video: "/video/v1.mp4"
    },
    ];

    function ProjectsSection() {
    const sectionRef = useRef(null);
    const innerRef = useRef(null);
    const cardsRef = useRef([]);
    const [selectedProject, setSelectedProject] = useState(null);
    cardsRef.current = [];

    // Scroll in from right
    useEffect(() => {
        const ctx = gsap.context(() => {
        gsap.fromTo(
            innerRef.current,
            { x: "100%", opacity: 0 },
            {
            x: "0%",
            opacity: 1,
            ease: "power2.out",
            duration: 1,
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play reverse play reverse",
            },
            }
        );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Card fade-up stagger
    useEffect(() => {
        gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            },
        }
        );
    }, []);

    // Out-of-view class
    useEffect(() => {
        const section = document.querySelector("#projects");
        const observer = new IntersectionObserver(
        ([entry]) => {
            if (!entry.isIntersecting) section.classList.add("out-of-view");
            else section.classList.remove("out-of-view");
        },
        { root: null, threshold: 0 }
        );

        if (section) observer.observe(section);
        return () => observer.disconnect();
    }, []);

    const addToRefs = (el) => {
        if (el && !cardsRef.current.includes(el)) {
        cardsRef.current.push(el);
        }
    };

    const handleMouseMove = (e, index) => {
        const card = cardsRef.current[index];
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / 20).toFixed(2);
        const rotateY = ((x - centerX) / 20).toFixed(2);

        gsap.to(card, {
        rotationX: -rotateX,
        rotationY: rotateY,
        transformPerspective: 1000,
        duration: 0.5,
        });
    };

    const handleMouseLeave = (index) => {
        gsap.to(cardsRef.current[index], {
        rotationX: 0,
        rotationY: 0,
        duration: 0.4,
        ease: "power2.out",
        });
    };

    return (
        <section id="projects" className="projects-section" ref={sectionRef}>
        <div className="container" ref={innerRef}>
            <div className="row flex-column-reverse flex-md-row align-items-start justify-content-between">
            <div className="col-md-9">
                <div className="projects-box p-4 mb-4 rounded-4">
                <div className="row">
                    <div className="col-md-6 mb-3">
                    <strong>TIMEFRAME</strong>
                    <p>2023–2025</p>
                    </div>
                    <div className="col-md-6 mb-3">
                    <strong>DISCIPLINE</strong>
                    <p>Mobile Dev, Web Dev, UI/UX</p>
                    </div>
                    <div className="col-md-6 mb-3">
                    <strong>TOOLS</strong>
                    <p>Flutter, Vue, Laravel, Java, Figma</p>
                    </div>
                    <div className="col-md-6 mb-3">
                    <strong>INDUSTRY</strong>
                    <p>#Tech #Travel #E-commerce</p>
                    </div>
                </div>
                </div>
            </div>
            <div className="col-md-3 text-end">
                <h1 className="display-3 fw-bold mb-5">Projects</h1>
            </div>
            </div>

            <div className="project-grid">
            {projects.map((project, index) => (
                <div
                key={project.id}
                className="project-card"
                ref={addToRefs}
                onClick={() => setSelectedProject(project)}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={() => handleMouseLeave(index)}
                >
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                </div>
            ))}
            </div>

            {selectedProject && (
            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
            )}
        </div>
        </section>
    );
    }

    export default ProjectsSection;
