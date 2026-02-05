import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing";
import DashboardLayout from "@/pages/dashboard/layout";
import DashboardHome from "@/pages/dashboard/index";
import Catalog from "@/pages/dashboard/catalog";
import RiskRegister from "@/pages/dashboard/risk-register";
import COIDeclaration from "@/pages/dashboard/coi";
import GratifikasiLog from "@/pages/dashboard/gratifikasi";
import ThirdPartyDD from "@/pages/dashboard/third-party";
import EvidenceVault from "@/pages/dashboard/evidence";
import PreDecisionCheck from "@/pages/dashboard/pre-decision";
import RACITracker from "@/pages/dashboard/raci";
import EthicalSimulator from "@/pages/dashboard/ethical";
import PolicyAcknowledgement from "@/pages/dashboard/policy";
import PANCEKScorecard from "@/pages/dashboard/scorecard";
import SiapDokumen from "@/pages/dashboard/siap-dokumen";
import SiapInternalAudit from "@/pages/dashboard/siap-internal-audit";
import SiapEksternalAudit from "@/pages/dashboard/siap-eksternal-audit";
import SiapSurveillance from "@/pages/dashboard/siap-surveillance";
import IndustriesPage from "@/pages/dashboard/industries";
import MatrixPage from "@/pages/dashboard/matrix";

function WithDashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/dashboard">
        <WithDashboardLayout>
          <DashboardHome />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/catalog">
        <WithDashboardLayout>
          <Catalog />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/risk-register">
        <WithDashboardLayout>
          <RiskRegister />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/coi">
        <WithDashboardLayout>
          <COIDeclaration />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/gratifikasi">
        <WithDashboardLayout>
          <GratifikasiLog />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/third-party">
        <WithDashboardLayout>
          <ThirdPartyDD />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/evidence">
        <WithDashboardLayout>
          <EvidenceVault />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/pre-decision">
        <WithDashboardLayout>
          <PreDecisionCheck />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/raci">
        <WithDashboardLayout>
          <RACITracker />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/ethical">
        <WithDashboardLayout>
          <EthicalSimulator />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/policy">
        <WithDashboardLayout>
          <PolicyAcknowledgement />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/scorecard">
        <WithDashboardLayout>
          <PANCEKScorecard />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/siap-dokumen">
        <WithDashboardLayout>
          <SiapDokumen />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/siap-internal-audit">
        <WithDashboardLayout>
          <SiapInternalAudit />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/siap-eksternal-audit">
        <WithDashboardLayout>
          <SiapEksternalAudit />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/siap-surveillance">
        <WithDashboardLayout>
          <SiapSurveillance />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/industries">
        <WithDashboardLayout>
          <IndustriesPage />
        </WithDashboardLayout>
      </Route>
      <Route path="/dashboard/matrix">
        <WithDashboardLayout>
          <MatrixPage />
        </WithDashboardLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="smap-pancek-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
