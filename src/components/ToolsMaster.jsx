import { SiGit, SiGithub, SiMongodb } from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { FaTerminal } from "react-icons/fa";

import "./ToolsMaster.css";

function ToolsMaster() {
  const tools = [
    {
      name: "Git",
      category: "VERSION CONTROL",
      icon: <SiGit />,
    },
    {
      name: "GitHub",
      category: "CODE HOSTING",
      icon: <SiGithub />,
    },
    {
      name: "VS Code",
      category: "CODE EDITOR",
      icon: <VscVscode />,
    },
    {
      name: "MongoDB Shell",
      category: "DATABASE CLI",
      icon: <FaTerminal />,
    },
    {
      name: "MongoDB Compass",
      category: "DATABASE GUI",
      icon: <SiMongodb />,
    },
  ];

  return (
    <section className="tools" id="tools">
      <div className="tools-heading">
        <p>MY WORKSPACE</p>
        <h2>
          TOOLS I <span>USE.</span>
        </h2>

        <p className="tools-subtitle">
          Tools that help me write, manage and develop code.
        </p>
      </div>

      <div className="tools-container">
        {tools.map((tool, index) => (
          <div className="tool-card" key={tool.name}>
            <div className="tool-top">
              <span>0{index + 1}</span>
              <span className="tool-arrow">↗</span>
            </div>

            <div className="tool-icon">{tool.icon}</div>

            <div className="tool-info">
              <h3>{tool.name}</h3>
              <p>{tool.category}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ToolsMaster;
