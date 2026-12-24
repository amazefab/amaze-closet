import Link from "next/link";

export default function Page() {
  return (
    <><div className="min-h-screen bg-[#F6F0E8] text-[#100D0D] pt-32 pb-24"><div className="mx-auto max-w-3xl px-6 space-y-8"><header className="border-b border-[#100D0D]/15 pb-8"><p className="eyebrow text-[#431A28] mb-2">Legal & Client Care</p><h1 className="font-editorial text-4xl md:text-6xl font-light">Privacy Policy</h1></header><div className="space-y-6 text-sm font-light leading-relaxed text-[#3E3834]"><p>AmazeCloset respects the privacy of every client and business partner. Information provided during bookings, custom fitting profiles, newsletter subscriptions, and B2B enquiries is used solely to coordinate rentals, alterations, logistics, and concierge communication.</p><p>We never sell personal contact details or measurement profiles to third parties. Payment credentials in production deployments are handled exclusively via certified payment gateway partners (such as Razorpay).</p><p className="text-xs text-[#635B55]">Note: Review and finalize this policy with legal counsel prior to live commercial launch.</p></div></div></div></>
  );
}
