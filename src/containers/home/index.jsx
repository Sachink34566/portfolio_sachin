import React from "react";
import './styles.css';
import { Animate } from "react-simple-animate";
import { useNavigate } from "react-router-dom";
import { FaGithub, FaEnvelope } from "react-icons/fa";

const Home=()=>{

    const navigate=useNavigate();

    const handleNavigatetoContact=()=>{
        navigate('/contact');
    }

    const handleNavigatetoPortfolio=()=>{
        navigate('/portfolio');
    }

    return(
        <section id="home" className="home">
            <div className="home_glow home_glow-one"></div>
            <div className="home_glow home_glow-two"></div>

            <div className="home_inner">
                <Animate
                    play
                    duration={0.8}
                    delay={0.1}
                    start={{ opacity: 0, transform: "translateY(20px)" }}
                    end={{ opacity: 1, transform: "translateY(0px)" }}
                >
                    <div className="home_text-wrapper">
                        <span className="home_badge">Available for new opportunities</span>
                        <h1>
                            Hi, I'm <span className="home_gradient-text">Sachin Kumar</span>
                        </h1>
                        <h2 className="home_role">Full Stack .NET Developer</h2>
                        <p className="home_tagline">
                            I build enterprise microservices with .NET 6/10, ASP.NET Core, Angular 18
                            and PostgreSQL — deployed with AWS, Docker and Jenkins CI/CD.
                        </p>

                        <div className="home_actions">
                            <button className="btn-primary" onClick={handleNavigatetoContact}>Hire Me</button>
                            <button className="btn-outline" onClick={handleNavigatetoPortfolio}>View My Work</button>
                        </div>

                        <div className="home_socials">
                            <a href="https://github.com/Sachink34566" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                <FaGithub size={20} />
                            </a>
                            <a href="mailto:sachinkumar98504@gmail.com" aria-label="Email">
                                <FaEnvelope size={20} />
                            </a>
                        </div>
                    </div>
                </Animate>

                <Animate
                    play
                    duration={1}
                    delay={0.3}
                    start={{ opacity: 0, transform: "scale(0.85)" }}
                    end={{ opacity: 1, transform: "scale(1)" }}
                >
                    <div className="home_visual">
                        <div className="home_visual_ring">
                            <span className="home_visual_monogram">SK</span>
                        </div>
                        <span className="home_chip home_chip-1">Angular</span>
                        <span className="home_chip home_chip-2">.NET 10</span>
                        <span className="home_chip home_chip-3">AWS</span>
                        <span className="home_chip home_chip-4">Docker</span>
                    </div>
                </Animate>
            </div>
        </section>
    )
};
export default Home;