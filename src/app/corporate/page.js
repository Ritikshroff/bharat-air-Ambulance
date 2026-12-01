import React from "react";
import ComingSoon from "@/components/ComingSoon";

export const metadata = {
  title: "Corporate Medical & Repatriation Partnerships | Bharat Air Ambulance",
  description:
    "Corporate emergency medical evacuation, international repatriation, and employee assistance partnerships across India.",
  alternates: {
    canonical: "https://bhartiyanairambulanceservices.in/corporate",
  },
  robots: {
    index: false,
    follow: true,
  },
};

function Corporate() {
  return (
    <div>
      <ComingSoon />
    </div>
  );
}

export default Corporate;
