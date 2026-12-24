import Link from "next/link";
import FaqList from "@/components/FaqList";
import Newsletter from "@/components/Newsletter";
import Reveal from "@/components/Reveal";

export default function Page() {
  return (
    <><div className="pt-16"><section className="relative bg-[#F6F0E8] text-[#100D0D] py-24 md:py-32"><div className="mx-auto max-w-4xl px-6 md:px-10"><div className="text-center mb-14"><p className="eyebrow text-[#431A28] mb-3">Questions & Guidance</p><div className="overflow-hidden"><Reveal as="div" from={{opacity:"0.001",transform:"translateY(100%)"}}><h2 className="font-editorial text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-none">Frequently <span className="italic text-[#431A28]">Asked</span></h2></Reveal></div></div><FaqList /></div></section><section className="relative bg-[#1B1616] text-[#F6F0E8] py-20 md:py-24 border-t border-[#C6A36A]/20"><div className="mx-auto max-w-3xl px-6 text-center space-y-6"><p className="eyebrow text-[#C6A36A]">Private Journal & Enquiries</p><h2 className="font-editorial text-3xl md:text-5xl font-light">Receive Seasonal <span className="italic text-[#DEC292]">Lookbooks</span></h2><p className="mx-auto max-w-md text-sm font-light leading-relaxed text-[#BFB5A7]">Early access to newly archived bridal lehengas, groom capsules, and private partner previews.</p><Newsletter /></div></section></div></>
  );
}
