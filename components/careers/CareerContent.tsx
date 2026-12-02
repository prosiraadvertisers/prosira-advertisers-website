"use client";

import { useState } from "react";
import JobApplicationForm from "./JobApplicationForm";

export default function CareerContent() {
  const [selectedPosition, setSelectedPosition] = useState<
    (typeof positions)[0] | null
  >(null);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const positions = [
    {
      id: 1,
      title: "Business Development Manager – Exhibitions & Event Operations",
      type: "Full-Time",
      experience: "2–5 Years",
      location: "Pune, Maharashtra",
      qualification:
        "Graduate or Diploma holder in any relevant discipline. 3–5 years of relevant industry experience. Prior experience in exhibitions, event management, stall fabrication or advertising agencies preferred. Strong communication skills in English, Hindi and Marathi. Willingness to travel for client meetings, exhibitions and event execution. Ability to work independently and manage multiple projects.",
      salary: "As per experience and industry standards",
      description:
        "Company: Prosira Adtech Pvt. Ltd. | Department: Business Development & Event Operations. About the Role: We are looking for a dynamic, result-oriented and experienced professional to drive business development, exhibition sales, client acquisition, stall fabrication coordination and end-to-end event execution. The candidate should have strong commercial understanding, excellent communication skills and practical experience in managing exhibitions, corporate events, vendors and on-ground operations.",
      highlights: [
        "Business Development & Sales — Identify and generate new business opportunities.",
        "Acquire new corporate clients, exhibitors and business partners.",
        "Generate leads through cold calling, networking, client meetings and follow-ups.",
        "Prepare business proposals, quotations and commercial presentations.",
        "Negotiate with clients and convert enquiries into confirmed business.",
        "Achieve monthly and quarterly sales targets.",
        "Maintain a strong sales pipeline and submit regular business reports.",
        "Exhibition & Expo Management — Generate business for exhibitions, expos and trade shows.",
        "Handle exhibitor acquisition and coordination.",
        "Understand client requirements, exhibition objectives and budgets.",
        "Coordinate customized exhibition stall solutions.",
        "Manage exhibitor relationships from initial enquiry to project completion.",
        "Stall Design & Fabrication — Coordinate with creative, 3D design and production teams.",
        "Manage stall layouts, design briefs and client approvals.",
        "Coordinate stall fabrication, branding, signage, furniture and lighting requirements.",
        "Prepare and coordinate BOQs, costing and project budgets.",
        "Supervise stall installation and dismantling activities.",
        "Event Planning & Execution — Manage end-to-end execution of corporate events, exhibitions, product launches and promotional activities.",
        "Coordinate event infrastructure, logistics, manpower and technical requirements.",
        "Supervise on-ground teams and production activities.",
        "Ensure timely project delivery and quality execution.",
        "Handle last-minute operational requirements and challenges.",
        "Vendor & Budget Management — Identify, evaluate and onboard reliable vendors.",
        "Negotiate vendor quotations and commercial terms.",
        "Coordinate procurement, production and logistics.",
        "Monitor project expenses and ensure cost-effective execution.",
        "Maintain vendor relationships and quality standards.",
        "Client Servicing & Relationship Management — Act as the primary point of contact for assigned clients.",
        "Understand client requirements and provide suitable business solutions.",
        "Maintain regular communication and project updates.",
        "Ensure client satisfaction and develop long-term business relationships.",
        "Identify repeat business and upselling opportunities.",
      ],
      skills: [
        "B2B Sales & Business Development",
        "Exhibition & Expo Management",
        "Lead Generation & Client Acquisition",
        "Exhibition Stall Design & Fabrication Coordination",
        "Corporate Event Management",
        "Vendor Management & Negotiation",
        "Budgeting, Costing & BOQ Coordination",
        "Client Servicing",
        "Team Management & Leadership",
        "Excellent Communication & Presentation Skills",
        "Problem-Solving & Decision-Making Skills",
        "MS Office and CRM knowledge preferred",
      ],
      kpis: [
        "New Business Generation; Monthly Sales Target Achievement",
        "Lead-to-Client Conversion Ratio; New Client Acquisition",
        "Project Profitability; Timely Project Execution",
        "Client Retention & Satisfaction; Vendor Cost Optimization",
      ],
      benefits: [
        "Professional growth opportunities.",
        "Exposure to corporate clients and large-scale exhibitions.",
        "Dynamic and collaborative work environment.",
        "Opportunity to manage diverse projects.",
        "Competitive compensation based on experience and performance.",
        "Join Prosira Adtech Pvt. Ltd. and be a part of our growing team!",
      ],
    },
  ];

  const handleApplyClick = (position: typeof positions[0]) => {
    setSelectedPosition(position);
    setIsFormOpen(true);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-black via-neutral-950 to-black py-14 text-white md:py-20">

        {/* Background Glow */}
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="site-container relative z-10 max-w-7xl mx-auto px-4">

          {/* Heading */}
          <div className="mb-10 text-center md:mb-12">

            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">
              Careers at Prosira
            </p>

            <h1 className="text-2xl font-bold leading-tight md:text-4xl">
              Build Your Career With{" "}
              <span className="mt-2 block font-serif text-primary">
                Prosira Adtech Pvt. Ltd.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-gray-400">
              Join our creative advertising team in Pune and work on impactful
              branding, media planning, digital marketing and advertising campaigns.
            </p>
          </div>

          {/* Job Cards - Compact Thumbnail Style */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {positions.map((position) => (
              <div
                key={position.id}
                className="group relative flex flex-col h-full overflow-hidden rounded-2xl border border-primary/20 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-primary/40 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-primary/20"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                {/* Content Container */}
                <div className="relative z-10 flex flex-col h-full p-6">
                  
                  {/* Header Section */}
                  <div className="mb-4">
                    {/* Type & Experience Badges */}
                    <div className="mb-3 flex flex-wrap gap-2">
                      <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary whitespace-nowrap">
                        {position.type}
                      </span>
                      <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary whitespace-nowrap">
                        {position.experience}
                      </span>
                    </div>

                    {/* Job Title */}
                    <h3 className="text-xl font-bold text-white leading-tight mb-2 group-hover:text-primary transition-colors">
                      {position.title}
                    </h3>

                    {/* Location */}
                    <p className="text-xs text-gray-400 flex items-center gap-1.5">
                      <span>📍</span>
                      {position.location}
                    </p>
                  </div>

                  {/* Description - 2-3 lines */}
                  <p className="text-sm text-gray-400 leading-6 mb-4 line-clamp-3 flex-shrink-0">
                    {position.description}
                  </p>

                  {/* Skills Tags - Show 3 max */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {position.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-300 whitespace-nowrap"
                      >
                        {skill}
                      </span>
                    ))}
                    {position.skills.length > 3 && (
                      <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-400">
                        +{position.skills.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Spacer to push button to bottom */}
                  <div className="flex-grow" />

                  {/* View Details Button */}
                  <button
                    onClick={() => handleApplyClick(position)}
                    className="w-full rounded-xl border border-primary/40 bg-primary/20 px-4 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-lg hover:shadow-primary/50 active:scale-95"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Resume Section */}
          <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-primary/20 bg-white/[0.03] p-10 text-center backdrop-blur-xl">

            <h3 className="text-3xl font-bold text-white">
              Don&apos;t See Your Role?
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-gray-400 leading-7">
              We&apos;re always open to talented individuals. Send your resume and let us know how you can contribute to our growing team.
            </p>

            <a
              href="mailto:connect@prosira.in?subject=Resume%20Submission"
              className="mt-8 inline-flex items-center justify-center rounded-2xl bg-primary px-8 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary/90"
            >
              Send Your Resume
            </a>

            <p className="mt-6 text-sm text-gray-500">
              connect@prosira.in
            </p>

          </div>

          {/* Footer */}
          <div className="mt-16 text-center">

            <p className="text-sm text-gray-600">
              Prosira Adtech Pvt. Ltd. – Advertising Agency in Pune |
              Digital Marketing | Media Planning | Media Buying |
              Events & Exhibitions
            </p>

          </div>

        </div>
      </section>

      {/* Job Application Modal */}
      {selectedPosition && (
        <JobApplicationForm
          position={selectedPosition}
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}