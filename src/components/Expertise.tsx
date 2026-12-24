import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faNodeJs,
    faDocker,
    faGitAlt,
} from "@fortawesome/free-brands-svg-icons";
import Chip from "@mui/material/Chip";
import "../assets/styles/Expertise.scss";

const labelsFirst = [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Vue.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Redux Toolkit",
    "React Query",
];

const labelsSecond = [
    "Node.js",
    "Express.js",
    "NestJS",
    "Laravel",
    "PHP",
    "REST APIs",
    "JWT",
    "MongoDB",
    "Mongoose",
    "PostgreSQL",
    "MySQL",
    "MVC",
    "Modular Architecture",
];

const labelsThird = [
    "Docker",
    "Git",
    "GitHub",
    "GitHub Actions",
    "Postman",
    "Swagger / OpenAPI",
    "Jest",
    "Supertest",
    "LangChain",
    "RAG",
    "Embeddings",
    "Tool Calling",
    "MCP",
    "Linux",
    "UML",
    "Agile Scrum",
];

function Expertise() {
    return (
        <div className="container" id="expertise">
            <div className="skills-container">
                <h1>Expertise</h1>

                <div className="skills-grid">

                    <div className="skill">
                        <FontAwesomeIcon icon={faNodeJs} size="3x" />

                        <h3>Full Stack Web Development</h3>

                        <p>
                            I build modern and responsive web applications
                            using JavaScript and TypeScript, developing
                            reusable frontend components and dynamic
                            user interfaces with modern frameworks.
                        </p>

                        <div className="flex-chips">
                            <span className="chip-title">Tech stack:</span>

                            {labelsFirst.map((label, index) => (
                                <Chip
                                    key={index}
                                    className="chip"
                                    label={label}
                                />
                            ))}
                        </div>
                    </div>


                    <div className="skill">
                        <FontAwesomeIcon icon={faDocker} size="3x" />

                        <h3>Backend, APIs & Databases</h3>

                        <p>
                            I design modular backend architectures and
                            secure REST APIs, manage databases, implement
                            authentication and build scalable server-side
                            applications.
                        </p>

                        <div className="flex-chips">
                            <span className="chip-title">Tech stack:</span>

                            {labelsSecond.map((label, index) => (
                                <Chip
                                    key={index}
                                    className="chip"
                                    label={label}
                                />
                            ))}
                        </div>
                    </div>


                    <div className="skill">
                        <FontAwesomeIcon icon={faGitAlt} size="3x" />

                        <h3>AI Integration, Testing & Tools</h3>

                        <p>
                            I integrate generative AI capabilities into
                            web applications using LLMs, semantic search
                            and RAG. I also apply testing practices,
                            containerization and modern development workflows.
                        </p>

                        <div className="flex-chips">
                            <span className="chip-title">Tools & Concepts:</span>

                            {labelsThird.map((label, index) => (
                                <Chip
                                    key={index}
                                    className="chip"
                                    label={label}
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Expertise;