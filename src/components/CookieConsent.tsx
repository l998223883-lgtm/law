import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

type ConsentState = "pending" | "accepted" | "rejected" | "customized";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = "voiceai-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Small delay so it doesn't flash on page load
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const saveConsent = (state: ConsentState, prefs?: CookiePreferences) => {
    const data = {
      state,
      preferences: prefs || preferences,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setVisible(false);
  };

  const handleAcceptAll = () => {
    saveConsent("accepted", { essential: true, analytics: true, marketing: true });
  };

  const handleRejectAll = () => {
    saveConsent("rejected", { essential: true, analytics: false, marketing: false });
  };

  const handleSaveCustom = () => {
    saveConsent("customized", preferences);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
      <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card shadow-2xl">
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-display text-lg font-semibold text-foreground">
                We value your privacy
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                We use cookies to enhance your experience, analyze site traffic, and for marketing.
                You can customize your preferences or accept all cookies.{" "}
                <Link to="/privacy" className="text-primary hover:underline">
                  Learn more
                </Link>
              </p>
            </div>
            <button
              onClick={handleRejectAll}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {showCustomize && (
            <div className="mt-6 space-y-4 border-t border-border pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Essential Cookies</p>
                  <p className="text-xs text-muted-foreground">Required for the site to function</p>
                </div>
                <div className="rounded-full bg-primary/20 px-3 py-1 text-xs text-primary">
                  Always On
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Analytics Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Help us understand how you use the site
                  </p>
                </div>
                <button
                  onClick={() =>
                    setPreferences((p) => ({ ...p, analytics: !p.analytics }))
                  }
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    preferences.analytics ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-background shadow transition-transform ${
                      preferences.analytics ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Marketing Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Used for targeted advertising
                  </p>
                </div>
                <button
                  onClick={() =>
                    setPreferences((p) => ({ ...p, marketing: !p.marketing }))
                  }
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    preferences.marketing ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-background shadow transition-transform ${
                      preferences.marketing ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {showCustomize ? (
              <>
                <Button onClick={handleSaveCustom} size="sm">
                  Save Preferences
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowCustomize(false)}>
                  Back
                </Button>
              </>
            ) : (
              <>
                <Button onClick={handleAcceptAll} size="sm">
                  Accept All
                </Button>
                <Button variant="outline" size="sm" onClick={handleRejectAll}>
                  Reject All
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowCustomize(true)}>
                  Customize
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
