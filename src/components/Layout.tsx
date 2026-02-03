import { Link, useLocation, useNavigate } from "react-router-dom";
import { HeroButton, SecondaryButton } from "@/components/ui/button-variants";
import { ChevronLeft, Shield, MapPin, Building2, Map, FileText, Menu, Heart, BarChart3 } from "lucide-react";
import { GlobalBanner } from "@/components/GlobalBanner";
import { Footer } from "@/components/Footer";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { t } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { toast } from "@/components/ui/sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LayoutProps {
  children: React.ReactNode;
  showBackButton?: boolean;
  backTo?: string;
}

export function Layout({ children, showBackButton, backTo = "/" }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [hasSavedPlan, setHasSavedPlan] = useState(false);
  const [planUrl, setPlanUrl] = useState<string>("/results");
  const [hasShownToast, setHasShownToast] = useState(false);

  // Check for partner parameter
  const urlParams = new URLSearchParams(window.location.search);
  const partner = urlParams.get("partner");

  // Check if user has a saved plan
  useEffect(() => {
    const checkForPlan = () => {
      const evaluation = sessionStorage.getItem("ltss-evaluation");
      const intake = sessionStorage.getItem("ltss-intake");
      const savedResultId = sessionStorage.getItem("ltss-result-id");

      if (evaluation && intake) {
        setHasSavedPlan(true);
        if (savedResultId) {
          setPlanUrl(`/results/${savedResultId}`);
        } else {
          setPlanUrl("/results");
        }
      } else {
        setHasSavedPlan(false);
      }
    };

    checkForPlan();

    // Listen for storage changes
    window.addEventListener("storage", checkForPlan);
    return () => window.removeEventListener("storage", checkForPlan);
  }, []);

  // Check if currently on results page
  const isOnResultsPage = location.pathname.startsWith("/results");

  // Show toast when leaving results page (only once per session)
  useEffect(() => {
    const wasOnResults = sessionStorage.getItem("was-on-results");
    if (wasOnResults === "true" && !isOnResultsPage && hasSavedPlan && !hasShownToast) {
      setHasShownToast(true);
      toast.info(t("nav.planToast"), {
        id: "plan-available",
        duration: 5000,
        action: {
          label: t("nav.viewYourPlan"),
          onClick: () => navigate(planUrl),
        },
      });
    }

    if (isOnResultsPage) {
      sessionStorage.setItem("was-on-results", "true");
    }
  }, [isOnResultsPage, hasSavedPlan, planUrl, hasShownToast, navigate]);

  // Only show button if plan exists AND not currently on results page
  const showPlanButton = hasSavedPlan && !isOnResultsPage;

  const navItems = [
    { to: "/recognizing-caregiving", icon: Heart, label: "Recognizing Caregiving" },
    { to: "/state-of-caregiving", icon: BarChart3, label: "Caregiving in the United States" },
    { to: "/state-map", icon: Map, label: t("nav.stateRules") },
    { to: "/benefits-ecosystem", icon: Building2, label: t("nav.benefits") },
    { to: "/navigator-resources", icon: MapPin, label: t("nav.navigators") },
    { to: "/about/privacy", icon: Shield, label: t("nav.privacy") },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <GlobalBanner />

      {/* Header */}
      <header className="sticky top-0 z-[60] border-b border-primary/20 bg-primary shadow-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-shrink">
              {showBackButton && (
                <Link to={backTo} className="flex-shrink-0">
                  <SecondaryButton size="sm" className="gap-1 sm:gap-2 px-2 sm:px-3">
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Back</span>
                  </SecondaryButton>
                </Link>
              )}
              <div className="min-w-0">
                <Link to="/" className="block">
                  <h1 className="text-sm sm:text-xl font-heading font-bold text-primary-foreground transition-colors leading-tight">
                    <span className="sm:hidden">{t("header.title")}</span>
                    <span className="hidden sm:inline">{t("header.title")}</span>
                  </h1>
                  <p className="text-[10px] text-primary-foreground/70 sm:hidden leading-tight -mt-0.5">
                    {t("header.subtitle")}
                  </p>
                  <p className="text-xs text-primary-foreground/80 hidden sm:block leading-tight mt-0.5">
                    {t("header.subtitle")}
                  </p>
                </Link>
                {partner && (
                  <p className="text-xs text-primary-foreground/70 mt-1 truncate">
                    Shared by {partner}
                  </p>
                )}
              </div>
            </div>

            {/* Desktop Navigation - hamburger menu to reduce clutter */}
            <div className="hidden lg:flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 text-primary-foreground/80 hover:text-primary-foreground rounded-md hover:bg-primary-soft/20">
                    <Menu className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 border border-border shadow-lg z-[100]" style={{ backgroundColor: '#F9EFE6' }}>
                  {navItems.map((item) => (
                    <DropdownMenuItem key={item.to} asChild>
                      <Link
                        to={item.to}
                        className="flex items-center gap-3 px-3 py-2.5 cursor-pointer"
                      >
                        <item.icon className="w-4 h-4 text-muted-foreground" />
                        <span>{item.label}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* View Your Plan Button - Desktop */}
              {showPlanButton && (
                <Link to={planUrl}>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors shadow-sm">
                    <FileText className="w-4 h-4" />
                    <span>{t("nav.viewYourPlan")}</span>
                  </button>
                </Link>
              )}

              <LanguageSwitcher />
            </div>

            {/* Mobile/Tablet Navigation - Below lg (< 1024px) */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Navigation Menu Dropdown - First */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 text-primary-foreground/80 hover:text-primary-foreground rounded-md hover:bg-primary-soft/20">
                    <Menu className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 border border-border shadow-lg z-[100]" style={{ backgroundColor: '#F9EFE6' }}>
                  {navItems.map((item) => (
                    <DropdownMenuItem key={item.to} asChild>
                      <Link
                        to={item.to}
                        className="flex items-center gap-3 px-3 py-2.5 cursor-pointer"
                      >
                        <item.icon className="w-4 h-4 text-muted-foreground" />
                        <span>{item.label}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* View Your Plan Button - Mobile/Tablet - Second */}
              {showPlanButton && (
                <Link to={planUrl}>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors shadow-sm">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{t("nav.yourPlan")}</span>
                  </button>
                </Link>
              )}

              {/* Language Switcher - Last */}
              <LanguageSwitcher />
            </div>
          </div>

          {partner && (
            <div className="mt-2 sm:mt-3 p-2 bg-primary-soft/20 rounded text-xs text-primary-foreground/80">
              <strong>Disclaimer:</strong> {partner} does not provide legal advice or application
              services and is not responsible for outcomes. This is provided as an educational
              resource only.
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 overflow-x-hidden w-full">
        {children}
      </main>

      <Footer />
    </div>
  );
}