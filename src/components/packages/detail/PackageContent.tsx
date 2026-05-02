"use client";

import { Check, X, Clock, MapPin, ShieldCheck, Ticket, Users, MessageSquare } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Clock, title: "Duration", detail: "7 Days / 6 Nights" },
  { icon: MapPin, title: "Live Tour Guide", detail: "English, Hindi" },
  { icon: ShieldCheck, title: "Free Cancellation", detail: "Cancel up to 24h before" },
  { icon: Ticket, title: "Mobile Ticketing", detail: "Use your phone or print" },
  { icon: Users, title: "Private Group", detail: "Solo or small groups" },
  { icon: MessageSquare, title: "Instant Confirmation", detail: "Secure your spot now" },
];

export default function PackageContent({ description, activity, inclusions, exclusions, details }: { 
  description: string, 
  activity: string[], 
  inclusions: string[], 
  exclusions: string[],
  details: { label: string, value: string }[]
}) {
  return (
    <div className="space-y-12">
      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
        {HIGHLIGHTS.map((h, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
              <h.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">{h.title}</h4>
              <p className="text-gray-500 text-xs font-body">{h.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      <section>
        <h3 className="text-2xl font-bold font-heading text-gray-900 mb-6">Description</h3>
        <div className="text-gray-600 font-body leading-relaxed space-y-4">
          <p>{description}</p>
        </div>
      </section>

      {/* Activity */}
      <section>
        <h3 className="text-2xl font-bold font-heading text-gray-900 mb-6">What You&apos;ll Do</h3>
        <ul className="space-y-4 font-body text-gray-600">
          {activity.map((a, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* What's Included / Not Included */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-bold font-heading text-gray-900 mb-6">What&apos;s Included</h3>
          <ul className="space-y-3 font-body text-gray-600">
            {inclusions.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold font-heading text-gray-900 mb-6">What&apos;s Not Included</h3>
          <ul className="space-y-3 font-body text-gray-600">
            {exclusions.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <X className="w-5 h-5 text-error-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Details Table */}
      <section>
        <h3 className="text-2xl font-bold font-heading text-gray-900 mb-6">Details</h3>
        <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-soft">
          <div className="grid grid-cols-3 bg-gray-50 p-4 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <div>Language</div>
            <div>Duration</div>
            <div>Cancellation Policy</div>
          </div>
          <div className="grid grid-cols-3 p-6 font-body text-sm text-gray-700">
            <div>English</div>
            <div>7 Days</div>
            <div>24h Before</div>
          </div>
        </div>
      </section>
    </div>
  );
}
