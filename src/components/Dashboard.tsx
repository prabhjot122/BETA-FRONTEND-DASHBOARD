import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Card } from "@/components/ui/card";
import data from "./data.json";
import './Dashboard.css'
import ProfileSection from "./ProfileSection";
import { Clock } from "lucide-react";

export default function Page() {
  const pct = 70;

  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />

        {/* wrapper ensures parent can shrink/grow correctly */}
        <div className="flex flex-1 flex-col min-h-0">
          {/* Main flex container:
              - column on small
              - row with wrapping on md/lg
              - fixed-height, no-wrap layout on xl (>=1280px)
          */}
          <div
            className="@container/main flex flex-col md:flex-row md:flex-wrap xl:flex-nowrap gap-4 p-4 md:p-6 min-h-0 w-full
                       xl:h-[calc(100vh-var(--header-height,56px))] xl:overflow-hidden"
          >
            {/* ----------------
                LEFT COLUMN
                (SectionCards on top, Chart at bottom)
                On xl: width = 50% (left)
            ------------------ */}
            <div className="order-1 h-[20%] lg:h-[50%] xl:h-[100%] lg:order-1 md:h-[30%] md:w-full lg:w-[48%] xl:w-1/2 min-h-0 flex flex-col gap-4">
              {/* Top: SectionCards (~2/6 of column height on xl) */}
              <div
                className="min-h-0 w-full flex flex-col"
                style={{ flex: "1.2 1 0%" }}
              >
                {/* allow internal scrolling if content larger */}
                <div className="h-full min-h-0 overflow-auto">
                  <SectionCards />
                </div>
              </div>

              {/* Bottom: ChartArea (~4/6 of column height on xl) */}
              <div
                className="min-h-0  w-full flex flex-col"
                style={{ flex: "4 1 0%" }}
              >
                <div className="h-full min-h-0 overflow-auto">
                  <ChartAreaInteractive />
                </div>
              </div>
            </div>

            {/* ----------------
                CENTER COLUMN
                (Profile card on top, DataTable bottom)
                On xl: width = 25%
            ------------------ */}
            <div className="order-2  lg:order-2 md:w-full lg:w-[48%] lg:h-[50%] xl:h-full xl:w-1/4 min-h-0 flex flex-col gap-4">
              {/* Top: Profile / small card (~2/6) */}
              <div
                className="min-h-0 w-full flex flex-col"
                style={{ flex: "1.2 1 0%" }}
              >
                <div className="container">
  <div className="profile-card">
    {/* Top Section: Header and Body Text */}
    <div>
      <div className="card-header">
        <div className="icon-wrapper">
          {/* Your SVG or Icon component for the Clock goes here */}
          <svg
            className="icon"
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 24 24"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"></path>
            <path d="M13 7h-2v5.414l3.293 3.293 1.414-1.414L13 11.586z"></path>
          </svg>
        </div>
        <h3 className="header-title">Complete Your Profile</h3>
      </div>

      <div className="card-body">
        <h4 className="body-title">
          Want to become Verified so that you can publish Articles And
          Research Papers?
        </h4>
        <p className="body-subtitle">Get done your KYC Verification Now!</p>
      </div>
    </div>

    {/* Bottom Section: Progress Bar */}
    <div>
      <div className="progress-section">
        <div className="progress-label">{pct}% of Profile Completed</div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fg"
            style={{ width: `${pct}%`, backgroundColor: "#D4AF37" }}
          ></div>
        </div>
      </div>
    </div>
  </div>
</div>
              </div>

              {/* Bottom: DataTable (~4/6) */}
              <div
                className="min-h-0 w-full flex flex-col"
                style={{ flex: "4 1 0%" }}
              >
                <div className="h-full min-h-0 overflow-auto">
                  <DataTable data={data} />
                </div>
              </div>
            </div>

            {/* ----------------
                RIGHT COLUMN
                (ProfileSection - full height)
                On xl: width = 25%
            ------------------ */}
            <div className="order-3 lg:order-3 md:w-full lg:w-full xl:w-1/4 min-h-0 flex flex-col">
              <div className="h-full min-h-0 overflow-auto">
                <ProfileSection />
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
