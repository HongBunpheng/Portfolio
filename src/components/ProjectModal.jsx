    import './ProjectModal.css';
    import { useState } from 'react';

    export default function ProjectModal({ project, onClose }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const isVideo = !!project.video;
    const hasImages = project.images && project.images.length > 0;

    const handlePrev = () => {
        if (!hasImages) return;
        setCurrentIndex((prev) =>
        prev === 0 ? project.images.length - 1 : prev - 1
        );
    };

    const handleNext = () => {
        if (!hasImages) return;
        setCurrentIndex((prev) =>
        prev === project.images.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
        <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={onClose}>
            ×
            </button>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            {/* Media Section */}
            <div className="modal-media">
            {isVideo ? (
                <video
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                className="modal-video"
                />
            ) : hasImages ? (
                <>
                <img
                    src={project.images[currentIndex].src}
                    alt={project.images[currentIndex].label}
                    className="modal-image"
                    />
                    <p className="image-label text-center mt-2">{project.images[currentIndex].label}</p>

                <div className="modal-controls">
                    <button onClick={handlePrev}>←</button>
                    <span>
                    {currentIndex + 1} / {project.images.length}
                    </span>
                    <button onClick={handleNext}>→</button>
                </div>
                </>
            ) : (
                <div className="modal-image-placeholder">[ Screenshot Placeholder ]</div>
            )}
            </div>

            {/* Links */}
            <div className="modal-links">
            <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
            </a>
            {project.github2 && (
                <a href={project.github2} target="_blank" rel="noreferrer">
                GitHub (Backend)
                </a>
            )}
            </div>
        </div>
        </div>
    );
    }
