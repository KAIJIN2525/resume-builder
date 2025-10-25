import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Award,
  Briefcase,
  GraduationCap,
} from "lucide-react";

const ExecutiveTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-6xl mx-auto bg-white text-gray-800 shadow-lg">
      {/* Header with subtle background */}
      <header
        className="bg-gray-50 p-8 border-b-4"
        style={{ borderColor: accentColor }}
      >
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {data.personal_info?.full_name || "Your Name"}
            </h1>
            <p className="text-xl text-gray-600 font-light">
              {data.personal_info?.profession || "Executive Professional"}
            </p>
          </div>
          <div className="text-right">
            <div className="flex flex-col gap-1 text-sm text-gray-600">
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

      <div className="grid md:grid-cols-3 gap-8 p-8">
        {/* Main Content - 2/3 width */}
        <div className="md:col-span-2 space-y-8">
          {/* Professional Summary */}
          {data.professional_summary && (
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Briefcase className="size-5" style={{ color: accentColor }} />
                EXECUTIVE SUMMARY
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {data.professional_summary}
              </p>
            </section>
          )}

          {/* Core Achievements */}
          {data.experience && data.experience.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Award className="size-5" style={{ color: accentColor }} />
                PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-6">
                {data.experience.map((exp, index) => (
                  <div
                    key={index}
                    className="border-l-4 pl-4"
                    style={{ borderColor: accentColor }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {exp.position}
                        </h3>
                        <p
                          className="font-medium"
                          style={{ color: accentColor }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">
                        {formatDate(exp.start_date)} -{" "}
                        {exp.is_current ? "Present" : formatDate(exp.end_date)}
                      </div>
                    </div>
                    {exp.description && (
                      <div className="text-gray-700 leading-relaxed">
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
        </div>

        {/* Sidebar - 1/3 width */}
        <aside className="space-y-8">
          {/* Core Competencies */}
          {data.skills && data.skills.length > 0 && (
            <section>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Award className="size-5" style={{ color: accentColor }} />
                CORE COMPETENCIES
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {data.skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="size-2 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    ></div>
                    <span className="text-sm text-gray-700">{skill}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education && data.education.length > 0 && (
            <section>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <GraduationCap
                  className="size-5"
                  style={{ color: accentColor }}
                />
                EDUCATION
              </h3>
              <div className="space-y-4">
                {data.education.map((edu, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-gray-900">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-gray-600">{edu.institution}</p>
                    <p className="text-xs text-gray-500">
                      {formatDate(edu.graduation_date)}
                    </p>
                    {edu.gpa && (
                      <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Additional Contact */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MapPin className="size-5" style={{ color: accentColor }} />
              CONTACT
            </h3>
            <div className="space-y-2 text-sm">
              {data.personal_info?.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  <span>{data.personal_info.location}</span>
                </div>
              )}
              {data.personal_info?.linkedin && (
                <div className="flex items-center gap-2">
                  <Linkedin className="size-4" />
                  <span className="break-all">
                    {data.personal_info.linkedin}
                  </span>
                </div>
              )}
              {data.personal_info?.website && (
                <div className="flex items-center gap-2">
                  <Linkedin className="size-4" />
                  <span className="break-all">
                    {data.personal_info.website}
                  </span>
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default ExecutiveTemplate;
