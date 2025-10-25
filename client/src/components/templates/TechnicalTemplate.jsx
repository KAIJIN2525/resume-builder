import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Code2,
  Server,
  Database,
  Cpu,
} from "lucide-react";

const TechnicalTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  // Categorize skills (you might want to enhance this logic)
  const categorizeSkills = (skills) => {
    const languages = skills.filter((skill) =>
      [
        "javascript",
        "python",
        "java",
        "c++",
        "c#",
        "typescript",
        "go",
        "rust",
        "php",
        "ruby",
      ].includes(skill.toLowerCase())
    );
    const frameworks = skills.filter((skill) =>
      [
        "react",
        "angular",
        "vue",
        "django",
        "spring",
        "express",
        "laravel",
        "rails",
      ].includes(skill.toLowerCase())
    );
    const tools = skills.filter((skill) =>
      [
        "docker",
        "kubernetes",
        "aws",
        "git",
        "jenkins",
        "terraform",
        "ansible",
      ].includes(skill.toLowerCase())
    );
    const databases = skills.filter((skill) =>
      ["mysql", "postgresql", "mongodb", "redis", "elasticsearch"].includes(
        skill.toLowerCase()
      )
    );

    return { languages, frameworks, tools, databases };
  };

  const skillCategories = data.skills ? categorizeSkills(data.skills) : {};

  return (
    <div className="max-w-6xl mx-auto bg-white text-gray-800 font-mono">
      {/* Code-inspired header */}
      <header className="p-6 bg-gray-900 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              <span className="text-green-400">const</span>{" "}
              <span className="text-blue-400">developer</span>{" "}
              <span className="text-yellow-400">=</span>{" "}
              <span className="text-purple-400">
                "{data.personal_info?.full_name || "Your Name"}"
              </span>
            </h1>
            <p className="text-gray-300 text-sm">
              {data.personal_info?.profession || "Software Engineer"}
            </p>
          </div>
          <div className="text-right text-sm text-gray-300">
            <div className="space-y-1">
              {data.personal_info?.email && (
                <div className="flex items-center gap-2 justify-end">
                  <Mail className="size-4" />
                  <span>{data.personal_info.email}</span>
                </div>
              )}
              {data.personal_info?.phone && (
                <div className="flex items-center gap-2 justify-end">
                  <Phone className="size-4" />
                  <span>{data.personal_info.phone}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Tech Stack */}
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Code2 className="size-5" style={{ color: accentColor }} />
            TECH STACK
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.languages &&
              skillCategories.languages.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Cpu className="size-4" style={{ color: accentColor }} />
                    Languages
                  </h3>
                  <div className="space-y-1">
                    {skillCategories.languages.map((skill, index) => (
                      <div key={index} className="text-sm text-gray-700">
                        • {skill}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            {skillCategories.frameworks &&
              skillCategories.frameworks.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Code2 className="size-4" style={{ color: accentColor }} />
                    Frameworks
                  </h3>
                  <div className="space-y-1">
                    {skillCategories.frameworks.map((skill, index) => (
                      <div key={index} className="text-sm text-gray-700">
                        • {skill}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            {skillCategories.tools && skillCategories.tools.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Server className="size-4" style={{ color: accentColor }} />
                  Tools & DevOps
                </h3>
                <div className="space-y-1">
                  {skillCategories.tools.map((skill, index) => (
                    <div key={index} className="text-sm text-gray-700">
                      • {skill}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {skillCategories.databases &&
              skillCategories.databases.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Database
                      className="size-4"
                      style={{ color: accentColor }}
                    />
                    Databases
                  </h3>
                  <div className="space-y-1">
                    {skillCategories.databases.map((skill, index) => (
                      <div key={index} className="text-sm text-gray-700">
                        • {skill}
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </section>

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold mb-4">EXPERIENCE</h2>
            <div className="space-y-6">
              {data.experience.map((exp, index) => (
                <div
                  key={index}
                  className="border-l-2 pl-4"
                  style={{ borderColor: accentColor }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{exp.position}</h3>
                      <p className="text-sm" style={{ color: accentColor }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-sm text-gray-500 text-right">
                      <div>
                        {formatDate(exp.start_date)} -{" "}
                        {exp.is_current ? "Present" : formatDate(exp.end_date)}
                      </div>
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-sm text-gray-700 mt-2">
                      <ul className="list-disc list-inside space-y-1">
                        {exp.description.split("\n").map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.project && data.project.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold mb-4">PROJECTS</h2>
            <div className="space-y-4">
              {data.project.map((proj, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded border">
                  <h3 className="font-semibold">{proj.name}</h3>
                  {proj.tech_stack && (
                    <div className="flex flex-wrap gap-1 my-2">
                      {proj.tech_stack.split(",").map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs bg-gray-200 rounded"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  {proj.description && (
                    <p className="text-sm text-gray-700">{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact & Links */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold mb-2">CONTACT</h3>
            <div className="space-y-1 text-gray-700">
              {data.personal_info?.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  <span>{data.personal_info.location}</span>
                </div>
              )}
              {data.personal_info?.linkedin && (
                <div className="flex items-center gap-2">
                  <Linkedin className="size-4" />
                  <span>{data.personal_info.linkedin}</span>
                </div>
              )}
              {data.personal_info?.website && (
                <div className="flex items-center gap-2">
                  <Github className="size-4" />
                  <span>{data.personal_info.website}</span>
                </div>
              )}
            </div>
          </div>
          {data.education && data.education.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">EDUCATION</h3>
              <div className="space-y-2">
                {data.education.map((edu, index) => (
                  <div key={index}>
                    <p className="font-medium">{edu.degree}</p>
                    <p className="text-sm text-gray-600">{edu.institution}</p>
                    <p className="text-xs text-gray-500">
                      {formatDate(edu.graduation_date)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default TechnicalTemplate;
