import React from "react";
import AdminLeadsClient from "./AdminLeadsClient";

export const metadata = {
  title: "Admin Dispatch Leads | Bharat Air Ambulance",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLeadsPage() {
  return <AdminLeadsClient />;
}
