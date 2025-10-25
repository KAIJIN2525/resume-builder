import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Palette,
  Code2,
  Zap,
} from "lucide-react";

const CreativeTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-5xl mx-auto bg-white text-gray-800 font-sans">
      {/* Asymmetrical header */}
      <header className="p-8 border-l-8" style={{ borderColor: accentColor }}>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              {data.personal_info?.full_name || "Your Name"}
            </h1>
            <p className="text-xl text-gray-600 font-light">
              {data.personal_info?.profession || "Creative Professional"}
            </p>
          </div>
          {data.personal_info?.image && (
            <div
              className="w-24 h-24 rounded-full overflow-hidden border-4"
              style={{ borderColor: accentColor }}
            >
              <img
                src={
                  typeof data.personal_info.image === "string"
                    ? data.personal_info.image
                    : URL.createObjectURL(data.personal_info.image)
                }
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Creative contact layout */}
        <div className="flex flex-wrap gap-6 mt-6 text-sm">
          {data.personal_info?.email && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100">
              <Mail className="size-4" style={{ color: accentColor }} />
              <span>{data.personal_info.email}</span>
            </div>
          )}
          {data.personal_info?.phone && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100">
              <Phone className="size-4" style={{ color: accentColor }} />
              <span>{data.personal_info.phone}</span>
            </div>
          )}
          {data.personal_info?.location && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100">
              <MapPin className="size-4" style={{ color: accentColor }} />
              <span>{data.personal_info.location}</span>
            </div>
          )}
        </div>
      </header>

      <div className="p-8">
        {/* Portfolio-style project showcase */}
        {data.project && data.project.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-light mb-8 flex items-center gap-3">
              <Palette className="size-7" style={{ color: accentColor }} />
              Selected Work
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {data.project.map((proj, index) => (
                <div
                  key={index}
                  className="border-2 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
                  style={{ borderColor: accentColor + "40" }}
                >
                  <h3 className="text-xl font-semibold mb-2">{proj.name}</h3>
                  {proj.tech_stack && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {proj.tech_stack.split(",").map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs rounded-full text-white"
                          style={{ backgroundColor: accentColor }}
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  {proj.description && (
                    <p className="text-gray-600 leading-relaxed">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-light mb-8 flex items-center gap-3">
              <Zap className="size-7" style={{ color: accentColor }} />
              Experience
            </h2>
            <div className="space-y-6">
              {data.experience.map((exp, index) => (
                <div key={index} className="relative pl-8">
                  <div
                    className="absolute left-0 top-2 w-3 h-3 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  ></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.position}</h3>
                      <p className="text-lg" style={{ color: accentColor }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-sm text-gray-500">
                      {formatDate(exp.start_date)} -{" "}
                      {exp.is_current ? "Present" : formatDate(exp.end_date)}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-gray-600 leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills & Tools */}
        {data.skills && data.skills.length > 0 && (
          <section>
            <h2 className="text-3xl font-light mb-6 flex items-center gap-3">
              <Code2 className="size-7" style={{ color: accentColor }} />
              Skills & Tools
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full border-2 text-sm font-medium transition-all duration-300 hover:scale-105"
                  style={{
                    borderColor: accentColor,
                    color: accentColor,
                    backgroundColor: accentColor + "10",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CreativeTemplate;
