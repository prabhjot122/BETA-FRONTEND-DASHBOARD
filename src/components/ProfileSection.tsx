import React from "react";

/**
 * ProfileSection
 * A responsive, single-file React + Tailwind component that reproduces the mobile profile
 * section shown in the screenshot.
 *
 * Usage:
 * <ProfileSection />
 * or
 * <ProfileSection
 *   bannerUrl="/path/to/banner.jpg"
 *   avatarUrl="/path/to/avatar.jpg"
 *   name="Prabhjot Jaswal"
 *   subtitle="LLB(H) complete. Practicing lawyer at MP High court and District and session court Jabalpur"
 *   practiceArea="Corporate Law"
 *   degree="LLB(H) Complete"
 *   year="2022"
 *   bio="Short bio text here"
 * />
 */

export default function ProfileSection({
  bannerUrl = "https://static.vecteezy.com/system/resources/thumbnails/035/305/333/small/ai-generated-law-books-gavel-and-scales-symbolizing-justice-on-a-table-generative-ai-photo.jpg",
  avatarUrl = "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  name = "Prabhjot Jaswal",
  subtitle = "LLB(H) complete. Practicing lawyer at MP\nHigh court and District and session court\nJabalpur",
  practiceArea = "Corporate Law",
  degree = "LLB(H) Complete",
  year = "2022",
  bio = "Corporate Law",
}) {
  return (
    <div className="flex flex-1 h-full">
      <div className="bg-white w-full h-full border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Banner + Avatar */}
        <div className="relative h-36">
          <img
            src={bannerUrl}
            alt="banner"
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.98)" }}
          />

          {/* avatar - centered and overlapping */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-12">
            <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-gray-100">
              <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-16 px-6 pb-6 text-center h-full">
          <h3 className="text-lg font-medium text-gray-900">{name}</h3>
          <p className="mt-3 text-xs text-gray-500 whitespace-pre-line leading-relaxed">
            {subtitle}
          </p>

          <hr className="my-5 border-t border-gray-200" />

          {/* Form-like fields */}
          <div className="space-y-5 text-left">
            <div>
              <label className="text-sm text-gray-800 block mb-2">Practice Area</label>
              <div className="bg-gray-100 rounded-md px-4 py-3 text-gray-600 text-sm">{practiceArea}</div>
            </div>

            <div>
              <label className="text-sm text-gray-800 block mb-2">Degree</label>
              <div className="bg-gray-100 rounded-md px-4 py-3 text-gray-600 text-sm">{degree}</div>
            </div>

            <div>
              <label className="text-sm text-gray-800 block mb-2">Year of Passing</label>
              <div className="bg-gray-100 rounded-md px-4 py-3 text-gray-600 text-sm">{year}</div>
            </div>

            <div>
              <label className="text-sm text-gray-800 block mb-2">Bio</label>
              <div className="bg-gray-100 rounded-md px-4 py-4 text-gray-600 text-sm min-h-[72px]">{bio}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
