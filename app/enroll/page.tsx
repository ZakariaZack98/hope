import React from "react";
import Pill from "@/components/ui/Pill";
import EnrollmentForm from "@/components/enroll/EnrollmentForm";

/**
 * Student Enrolment page for HOPE by AFF (Server Component).
 */
export default function EnrollPage() {
  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="text-center space-y-4">
          <Pill variant="badge" size="md">
            Class 8–9 · 16-Week Programme
          </Pill>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#2B1B24] tracking-tight">
            HOPE by AFF Enrolment Form
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Join our 16-week comprehensive fertility literacy journey featuring 12 interactive online classes, 4 practical trainings, and compulsory AFF free medical camp volunteering. Grounded in our core principle: <strong className="text-[#8E1245] font-semibold">&ldquo;Educate and refer, never diagnose&rdquo;</strong>.
          </p>
        </header>

        <EnrollmentForm />
      </div>
    </main>
  );
}
