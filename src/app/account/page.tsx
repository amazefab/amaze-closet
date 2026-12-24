import Link from "next/link";
import AccountForm from "@/components/AccountForm";

export default function Page() {
  return (
    <><div className="min-h-screen bg-[#100D0D] text-[#F6F0E8] pt-28 pb-24"><div className="mx-auto max-w-4xl px-6 md:px-10"><header className="pb-10 border-b border-[#C6A36A]/20 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"><div><p className="eyebrow text-[#C6A36A] mb-2">Private Profile</p><h1 className="font-editorial text-4xl md:text-6xl font-light">Customer <span className="italic text-[#DEC292]">Account</span></h1></div><Link className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.24em] text-[#C6A36A] hover:underline" href="/bookings">View My Bookings <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-3.5 w-3.5" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link></header><AccountForm /></div></div></>
  );
}
