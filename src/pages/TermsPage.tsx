import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-3xl px-4 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <h1 className="font-display text-4xl font-bold text-foreground tracking-tight mb-2">
          Terms of Service
        </h1>
        <p className="text-muted-foreground mb-12">Last updated: March 9, 2026</p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing or using VoiceAI's conversational AI platform ("Service"), you agree to
              be bound by these Terms of Service. If you do not agree to these terms, do not use
              the Service.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              2. Description of Service
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              VoiceAI provides an API platform for building and deploying conversational voice AI
              agents. The Service includes voice synthesis, speech recognition, agent building
              tools, analytics, and related features.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              3. Account Registration
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You must provide accurate, complete information when creating an account. You are
              responsible for maintaining the confidentiality of your API keys and account
              credentials. You must immediately notify us of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              4. Acceptable Use
            </h2>
            <p className="text-muted-foreground leading-relaxed">You agree NOT to use the Service to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
              <li>Violate any laws or regulations</li>
              <li>Impersonate individuals without their consent</li>
              <li>Generate deceptive, fraudulent, or misleading content</li>
              <li>Harass, abuse, or harm others</li>
              <li>Distribute malware or interfere with the Service</li>
              <li>Circumvent usage limits or access controls</li>
              <li>Use voice cloning without proper authorization</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              5. Call Recording & Consent
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You are responsible for complying with all applicable call recording laws. Many
              jurisdictions require caller consent before recording. You must configure appropriate
              disclosure messages in your AI agents and obtain necessary consents. VoiceAI provides
              tools for compliance disclosures but does not guarantee legal compliance in your
              jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              6. Intellectual Property
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You retain ownership of your content, including custom agent configurations,
              knowledge bases, and call data. You grant VoiceAI a license to process this content
              to provide the Service. VoiceAI retains ownership of the platform, models, and
              underlying technology.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              7. Payment Terms
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Paid plans are billed monthly or annually as selected. Usage-based charges (API
              calls, minutes) are calculated at the end of each billing period. Refunds are
              provided at our discretion. We may modify pricing with 30 days notice.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              8. Service Level Agreement
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              VoiceAI targets 99.9% uptime for API availability. Scheduled maintenance windows are
              communicated in advance. Credits may be issued for extended outages per our SLA
              policy available at voiceai.com/sla.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              9. Limitation of Liability
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, VOICEAI SHALL NOT BE LIABLE FOR ANY
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES. OUR TOTAL
              LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY YOU IN THE TWELVE MONTHS PRECEDING THE
              CLAIM.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              10. Disclaimer of Warranties
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT GUARANTEE
              THAT AI RESPONSES WILL BE ACCURATE, APPROPRIATE, OR ERROR-FREE. YOU ARE RESPONSIBLE
              FOR REVIEWING AND VALIDATING AI OUTPUTS.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              11. Termination
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Either party may terminate this agreement at any time. Upon termination, your access
              to the Service will cease. You may export your data before termination. We may retain
              certain data as required by law or for legitimate business purposes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              12. Changes to Terms
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We may modify these Terms at any time. Material changes will be communicated via
              email or in-app notification at least 30 days in advance. Continued use after changes
              constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              13. Governing Law
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms are governed by the laws of the State of California, USA. Disputes shall
              be resolved in the courts of San Francisco County, California.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              14. Contact
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Questions about these Terms? Contact us at legal@voiceai.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
