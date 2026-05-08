import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-muted-foreground mb-12">Last updated: March 9, 2026</p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              1. Introduction
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              VoiceAI ("we," "our," or "us") is committed to protecting your privacy. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your information when
              you use our conversational AI platform and related services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              2. Information We Collect
            </h2>
            <h3 className="font-medium text-foreground mt-4 mb-2">2.1 Audio & Call Data</h3>
            <p className="text-muted-foreground leading-relaxed">
              When you use our voice AI agents, we collect and process:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
              <li>Call recordings and audio streams</li>
              <li>Transcripts generated from voice conversations</li>
              <li>Call metadata (duration, timestamps, caller IDs)</li>
              <li>Agent interaction logs and conversation flows</li>
            </ul>

            <h3 className="font-medium text-foreground mt-4 mb-2">2.2 Account Information</h3>
            <p className="text-muted-foreground leading-relaxed">
              We collect information you provide when creating an account, including name, email
              address, company information, and billing details.
            </p>

            <h3 className="font-medium text-foreground mt-4 mb-2">2.3 Usage Data</h3>
            <p className="text-muted-foreground leading-relaxed">
              We automatically collect information about how you interact with our platform,
              including pages visited, features used, and API calls made.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-muted-foreground leading-relaxed">We use collected data to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
              <li>Provide and improve our voice AI services</li>
              <li>Process and respond to voice conversations in real-time</li>
              <li>Generate transcripts and analytics from calls</li>
              <li>Train and improve our AI models (with your consent)</li>
              <li>Detect and prevent fraud or abuse</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              4. AI Processing & Model Training
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our AI agents process voice data in real-time to generate responses. By default, your
              call data is NOT used for model training. You may opt-in to contribute anonymized data
              to improve our services via your account settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              5. Data Retention
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You control how long we retain your call data through your account settings. Options
              range from 30 days to indefinite storage. Transcripts and recordings are automatically
              deleted after your selected retention period. Account information is retained for the
              duration of your account plus 30 days after deletion.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              6. Data Sharing & Third Parties
            </h2>
            <p className="text-muted-foreground leading-relaxed">We may share data with:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
              <li>Service providers (cloud hosting, telephony, analytics)</li>
              <li>Legal authorities when required by law</li>
              <li>Business partners with your explicit consent</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-2">
              We do NOT sell your personal information or call data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              7. Your Rights (GDPR/CCPA)
            </h2>
            <p className="text-muted-foreground leading-relaxed">You have the right to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
              <li>
                <strong>Access</strong> — Request a copy of your personal data
              </li>
              <li>
                <strong>Rectification</strong> — Correct inaccurate data
              </li>
              <li>
                <strong>Erasure</strong> — Request deletion of your data
              </li>
              <li>
                <strong>Portability</strong> — Export your data in machine-readable format
              </li>
              <li>
                <strong>Restriction</strong> — Limit how we process your data
              </li>
              <li>
                <strong>Objection</strong> — Opt out of certain processing activities
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-2">
              Exercise these rights via Settings → Privacy & Data, or contact privacy@voiceai.com.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              8. Security Measures
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We implement industry-standard security measures including encryption at rest and in
              transit (TLS 1.3), SOC 2 Type II compliance, regular security audits, and access
              controls. Audio data is encrypted with AES-256.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              9. Cookies & Tracking
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We use essential cookies for authentication and session management. Analytics cookies
              are optional and require your consent. You can manage cookie preferences at any time
              via the cookie banner or account settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              10. Contact Us
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              For privacy inquiries or to exercise your data rights:
            </p>
            <p className="text-muted-foreground mt-2">
              Email: privacy@voiceai.com
              <br />
              Address: 123 AI Boulevard, San Francisco, CA 94105
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
