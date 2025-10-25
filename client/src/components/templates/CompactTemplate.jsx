import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
} from "lucide-react";

const CompactTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white text-gray-800 text-sm">
      {/* Dense header */}
      <header
        className="flex justify-between items-start p-6 border-b-2"
        style={{ borderColor: accentColor }}
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {data.personal_info?.full_name || "Your Name"}
          </h1>
          <p className="text-gray-600">
            {data.personal_info?.profession || "Professional"}
          </p>
        </div>
        <div className="text-right text-xs space-y-1">
          {data.personal_info?.email && (
            <div className="flex items-center gap-1 justify-end">
              <Mail className="size-3" />
              <span>{data.personal_info.email}</span>
            </div>
          )}
          {data.personal_info?.phone && (
            <div className="flex items-center gap-1 justify-end">
              <Phone className="size-3" />
              <span>{data.personal_info.phone}</span>
            </div>
          )}
          {data.personal_info?.location && (
            <div className="flex items-center gap-1 justify-end">
              <MapPin className="size-3" />
              <span>{data.personal_info.location}</span>
            </div>
          )}
          {data.personal_info?.linkedin && (
            <div className="flex items-center gap-1 justify-end">
              <Linkedin className="size-3" />
              <span>{data.personal_info.linkedin.split("/").pop()}</span>
            </div>
          )}
        </div>
      </header>

      {/* Multi-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Professional Summary */}
          {data.professional_summary && (
            <section>
              <h2 className="font-bold mb-2 flex items-center gap-2 text-base">
                <Briefcase className="size-4" style={{ color: accentColor }} />
                SUMMARY
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {data.professional_summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {data.experience && data.experience.length > 0 && (
            <section>
              <h2 className="font-bold mb-3 flex items-center gap-2 text-base">
                <Briefcase className="size-4" style={{ color: accentColor }} />
                EXPERIENCE
              </h2>
              <div className="space-y-4">
                {data.experience.map((exp, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="font-semibold">{exp.position}</h3>
                        <p
                          className="text-gray-600"
                          style={{ color: accentColor }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-right text-xs text-gray-500 whitespace-nowrap">
                        {formatDate(exp.start_date)} -{" "}
                        {exp.is_current ? "Present" : formatDate(exp.end_date)}
                      </div>
                    </div>
                    {exp.description && (
                      <p className="text-gray-700 text-xs mt-1 leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.project && data.project.length > 0 && (
            <section>
              <h2 className="font-bold mb-3 flex items-center gap-2 text-base">
                <Code2 className="size-4" style={{ color: accentColor }} />
                PROJECTS
              </h2>
              <div className="space-y-3">
                {data.project.map((proj, index) => (
                  <div key={index}>
                    <h3 className="font-semibold">{proj.name}</h3>
                    {proj.description && (
                      <p className="text-gray-700 text-xs mt-1">
                        {proj.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <section>
              <h2 className="font-bold mb-3 flex items-center gap-2 text-base">
                <Award className="size-4" style={{ color: accentColor }} />
                SKILLS
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs rounded text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education && data.education.length > 0 && (
            <section>
              <h2 className="font-bold mb-3 flex items-center gap-2 text-base">
                <GraduationCap
                  className="size-4"
                  style={{ color: accentColor }}
                />
                EDUCATION
              </h2>
              <div className="space-y-4">
                {data.education.map((edu, index) => (
                  <div key={index}>
                    <h3 className="font-semibold">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </h3>
                    <p className="text-gray-600">{edu.institution}</p>
                    <div className="flex justify-between items-center text-xs text-gray-500 mt-1">
                      <span>{formatDate(edu.graduation_date)}</span>
                      {edu.gpa && <span>GPA: {edu.gpa}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Additional Info */}
          <section>
            <h2 className="font-bold mb-3 flex items-center gap-2 text-base">
              <Award className="size-4" style={{ color: accentColor }} />
              ADDITIONAL INFO
            </h2>
            <div className="space-y-2 text-xs text-gray-700">
              {data.personal_info?.website && (
                <div className="flex items-center gap-2">
                  <span className="font-medium">Website:</span>
                  <span>{data.personal_info.website}</span>
                </div>
              )}
              {/* You can add more fields like languages, certifications, etc. */}
              {data.personal_info?.languages && (
                <div className="flex items-center gap-2">
                  <span className="font-medium">Languages:</span>
                  <span>{data.personal_info.languages}</span>
                </div>
              )}
            </div>
          </section>

          {/* Quick Contact */}
          <section>
            <h2 className="font-bold mb-3 flex items-center gap-2 text-base">
              <Mail className="size-4" style={{ color: accentColor }} />
              QUICK CONTACT
            </h2>
            <div className="space-y-1 text-xs">
              {data.personal_info?.email && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span>{data.personal_info.email}</span>
                </div>
              )}
              {data.personal_info?.phone && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span>{data.personal_info.phone}</span>
                </div>
              )}
              {data.personal_info?.location && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span>{data.personal_info.location}</span>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Compact Footer */}
      <footer className="p-4 border-t text-center text-xs text-gray-500">
        References available upon request
      </footer>
    </div>
  );
};

export default CompactTemplate;
