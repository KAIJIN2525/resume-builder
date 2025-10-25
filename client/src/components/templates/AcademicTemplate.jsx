import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  GraduationCap,
  BookOpen,
  Award,
  Users,
} from "lucide-react";

const AcademicTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-5xl mx-auto bg-white text-gray-800">
      {/* Academic-style header */}
      <header className="text-center p-8 border-b-2 border-gray-300">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">
          {data.personal_info?.full_name || "Your Name"}
        </h1>
        <p className="text-xl text-gray-600 font-light mb-4">
          {data.personal_info?.profession || "Research Scholar"}
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          {data.personal_info?.email && (
            <div className="flex items-center gap-2">
              <Mail className="size-4" />
              <span>{data.personal_info.email}</span>
            </div>
          )}
          {data.personal_info?.phone && (
            <div className="flex items-center gap-2">
              <Phone className="size-4" />
              <span>{data.personal_info.phone}</span>
            </div>
          )}
          {data.personal_info?.location && (
            <div className="flex items-center gap-2">
              <MapPin className="size-4" />
              <span>{data.personal_info.location}</span>
            </div>
          )}
        </div>
      </header>

      <div className="p-8">
        {/* Research Interests */}
        {data.professional_summary && (
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
              <BookOpen className="size-6" style={{ color: accentColor }} />
              Research Interests
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {data.professional_summary}
            </p>
          </section>
        )}

        {/* Education - Emphasized for academic CVs */}
        {data.education && data.education.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
              <GraduationCap
                className="size-6"
                style={{ color: accentColor }}
              />
              Education
            </h2>
            <div className="space-y-6">
              {data.education.map((edu, index) => (
                <div
                  key={index}
                  className="border-l-4 pl-6 py-2"
                  style={{ borderColor: accentColor }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </h3>
                      <p
                        className="text-lg font-medium"
                        style={{ color: accentColor }}
                      >
                        {edu.institution}
                      </p>
                      {edu.thesis && (
                        <p className="text-gray-600 mt-1">
                          <strong>Thesis:</strong> {edu.thesis}
                        </p>
                      )}
                      {edu.advisor && (
                        <p className="text-gray-600">
                          <strong>Advisor:</strong> {edu.advisor}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600">
                        {formatDate(edu.graduation_date)}
                      </p>
                      {edu.gpa && (
                        <p className="text-gray-600">GPA: {edu.gpa}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Publications */}
        {data.project && data.project.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
              <BookOpen className="size-6" style={{ color: accentColor }} />
              Publications
            </h2>
            <div className="space-y-4">
              {data.project.map((pub, index) => (
                <div key={index} className="flex">
                  <div
                    className="flex-shrink-0 w-2 mr-4 rounded"
                    style={{ backgroundColor: accentColor }}
                  ></div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{pub.name}</h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {pub.description}
                    </p>
                    {pub.tech_stack && (
                      <p className="text-gray-500 text-xs mt-1">
                        <em>{pub.tech_stack}</em>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Research Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
              <Users className="size-6" style={{ color: accentColor }} />
              Research Experience
            </h2>
            <div className="space-y-6">
              {data.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {exp.position}
                      </h3>
                      <p className="text-lg" style={{ color: accentColor }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right text-gray-600">
                      {formatDate(exp.start_date)} -{" "}
                      {exp.is_current ? "Present" : formatDate(exp.end_date)}
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-gray-700 leading-relaxed">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills & Awards */}
        <div className="grid md:grid-cols-2 gap-8">
          {data.skills && data.skills.length > 0 && (
            <section>
              <h2 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
                <Award className="size-6" style={{ color: accentColor }} />
                Technical Skills
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {data.skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="size-2 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    ></div>
                    <span className="text-gray-700">{skill}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Additional sections can go here */}
          <section>
            <h2 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
              <Linkedin className="size-6" style={{ color: accentColor }} />
              Professional Profiles
            </h2>
            <div className="space-y-2 text-gray-700">
              {data.personal_info?.linkedin && (
                <div className="flex items-center gap-2">
                  <Linkedin className="size-4" />
                  <span>{data.personal_info.linkedin}</span>
                </div>
              )}
              {data.personal_info?.website && (
                <div className="flex items-center gap-2">
                  <BookOpen className="size-4" />
                  <span>{data.personal_info.website}</span>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AcademicTemplate;
