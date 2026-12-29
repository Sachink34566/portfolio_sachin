import React from "react";
import PageHeader from "../../components/pageheader";
import { AiFillSignal } from "react-icons/ai";
import { FiArrowUpRight, FiLock } from "react-icons/fi";
import ImageOne from '../../imges/image1.jpg';
import ImageTwo from '../../imges/image2.jpg';
import ImageThree from '../../imges/image3.jpg';
import "./styles.css";

const professionalProjects = [
  {
    id: 1,
    name: "KapitalNex / KNEX",
    company: "Ampsys Consulting Pvt. Ltd.",
    tech: [".NET 10", "ASP.NET Core", "Angular 18", "PostgreSQL", "RabbitMQ", "Docker", "Jenkins", "AWS"],
    highlights: [
      "Enterprise fund-management platform of 17 microservices behind an Ocelot API Gateway, using RabbitMQ for event-driven processing.",
      "Deployments managed across IIS (DEV/QA) and AWS EC2, S3, Secrets Manager and CloudWatch for production.",
      "Automated versioned PostgreSQL releases across 12 databases with a Jenkins pipeline."
    ]
  },
  {
    id: 2,
    name: "WealthERP Investor Portal",
    company: "Ampsys Consulting Pvt. Ltd.",
    tech: [".NET", "AngularJS", "SQL Server", "AWS"],
    highlights: [
      "Investor portfolio management portal built and maintained with .NET, AngularJS and SQL Server.",
      "Deployed on AWS EC2 and S3, with ongoing application performance improvements."
    ]
  }
];

const personalProjects = [
  {
    id: 1,
    name: "E-Commerce Project",
    category: "Development",
    tech: ["React", "JavaScript"],
    description: "A grocery delivery e-commerce app with product listings, cart and checkout flow.",
    image: ImageOne,
    link: "https://github.com/Sachink34566/Blinkit"
  },
  {
    id: 2,
    name: "Portfolio Website",
    category: "Development",
    tech: ["React", "CSS3"],
    description: "This personal portfolio, built with React to showcase projects, skills and experience.",
    image: ImageTwo,
    link: "https://github.com/Sachink34566/portfolio_sachin"
  },
  {
    id: 3,
    name: "CRUD Operation App",
    category: "Development",
    tech: [".NET Core", "ADO.NET", "SQL Server"],
    description: "A RESTful Web API demonstrating full CRUD operations with ADO.NET and SQL Server.",
    image: ImageThree,
    link: "https://github.com/Sachink34566/Curd_Operation_WebApi"
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio">
      <PageHeader headerText="My Portfolio" icon={<AiFillSignal size={32} />} />
      <div className="portfolio_content">

        <h3 className="portfolio_section_title">Professional Work</h3>
        <div className="portfolio_case_grid">
          {professionalProjects.map(item => (
            <div className="portfolio_case_card" key={item.id}>
              <div className="portfolio_case_card_header">
                <h4>{item.name}</h4>
                <span className="portfolio_case_card_badge">
                  <FiLock size={12} /> Client Project
                </span>
              </div>
              <span className="portfolio_case_card_company">{item.company}</span>
              <ul className="portfolio_case_card_highlights">
                {item.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </ul>
              <div className="portfolio_case_card_tech">
                {item.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="portfolio_section_title">Personal Projects</h3>
        <div className="portfolio_content_cards">
          {personalProjects.map(item => (
            <div className="portfolio_content_cards_item" key={item.id}>
              <div className="portfolio_content_cards_item_imag">
                <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                  <img src={item.image} alt={item.name} />
                  <div className="portfolio_content_cards_item_overlay">
                    <span className="portfolio_content_cards_item_category">{item.category}</span>
                    <h4>{item.name}</h4>
                    {item.description && (
                      <p className="portfolio_content_cards_item_description">{item.description}</p>
                    )}
                    {item.tech && (
                      <div className="portfolio_content_cards_item_tech">
                        {item.tech.map((tech, i) => (
                          <span key={i}>{tech}</span>
                        ))}
                      </div>
                    )}
                    <span className="portfolio_content_cards_item_link">
                      View Project <FiArrowUpRight size={16} />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
