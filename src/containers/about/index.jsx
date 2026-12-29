import React from "react";
import PageHeader from "../../components/pageheader";
import { BsInfoCircleFill } from "react-icons/bs";
import { FaDatabase, FaAws } from "react-icons/fa";
import { SiDotnet, SiAngular } from "react-icons/si";
import { Animate } from "react-simple-animate";
import "./styles.css";
const personalDetails=[
  {
    label:"Name",
    value:"Sachin Kumar",
  },
  {
    label:"Experience:",
    value:"2+ Years"
  },
  {
    label: "Address",
    value: "Bengaluru, India",
  },
  {
    label:"Email:",
    value:"sachinkumar98504@gmail.com"
  },
  {
    label:"Contact:",
    value:"6203841331"
  }
];

const jobSummary =
"Full Stack .NET Developer with 2+ years of experience in enterprise microservices using .NET 6/.NET 10, ASP.NET Core, Angular 18 and PostgreSQL. Hands-on with AWS, Docker and Jenkins CI/CD across DEV, UAT and production.";

const services = [
  {
    icon: <SiDotnet size={34} />,
    title: "Backend & Microservices",
    description: "ASP.NET Core Web APIs, Ocelot API Gateway and RabbitMQ-driven microservices."
  },
  {
    icon: <SiAngular size={34} />,
    title: "Angular Frontend",
    description: "Responsive SPA dashboards and screens built with Angular 18 and TypeScript."
  },
  {
    icon: <FaAws size={34} />,
    title: "Cloud & DevOps",
    description: "AWS (EC2, S3, Secrets Manager, CloudWatch), Docker and Jenkins CI/CD pipelines."
  },
  {
    icon: <FaDatabase size={34} />,
    title: "Databases",
    description: "Schema design and queries with PostgreSQL and SQL Server."
  }
];

const About = () => {
  const isMobile = window.innerWidth < 768;

  return (
    <section id="about" className="about">
      <PageHeader headerText="About Me" icon={<BsInfoCircleFill size={32} />} />

      <div className="about_content">

        {/* LEFT SIDE */}
        <div className="about_pernalwrapper">

          {/* First Animation */}
          <Animate
            play
            duration={1.2}
            delay={0.3}
            start={{ transform: `translateX(${isMobile ? "-200px" : "-900px"})` }}
            end={{ transform: "translateX(0px)" }}
          >
            <div className="about_card">
              <h3>Full Stack .NET Developer</h3>
              <p>{jobSummary}</p>
            </div>
          </Animate>

          {/* Second Animation */}
          <Animate
            play
            duration={1.2}
            delay={0.3}
            start={{ transform: `translateX(${isMobile ? "200px" : "1500px"})` }}
            end={{ transform: "translateX(0px)" }}
          >
            <div className="about_card">
              <h3 className="personInformation">Personal Information</h3>
              <ul>
                {personalDetails.map((item, i) => (
                  <li key={i}>
                    <span className="title">{item.label}</span>
                    <span className="value">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Animate>

        </div>

        {/* RIGHT SIDE */}
        <div className="about_servicewrapper">
          <Animate
            play
            duration={1.2}
            delay={0.3}
            start={{ transform: `translateX(${isMobile ? "150px" : "600px"})` }}
            end={{ transform: "translateX(0px)" }}
          >
            <div className="about_servicewrapper_inner">
              {services.map((service, i) => (
                <div className="about_service_card" key={i}>
                  <div className="about_service_card_icon">{service.icon}</div>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
          </Animate>
        </div>

      </div>
    </section>
  );
};

export default About;
