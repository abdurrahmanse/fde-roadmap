import Image from "next/image";

const navLinks = [
  { href: "#", label: "Store" },
  { href: "#", label: "Mac" },
  { href: "#", label: "iPad" },
  { href: "#", label: "iPhone" },
  { href: "#", label: "Watch" },
  { href: "#", label: "AirPods" },
  { href: "#", label: "Home & TV" },
  { href: "#", label: "Accessories" },
  { href: "#", label: "Support" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="text-[0.75rem] leading-[1.0] tracking-[-0.12px] text-white hover:text-surface-pearl transition-colors px-2 py-[10px]"
    >
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Global Nav */}
      <nav className="fixed top-0 left-0 right-0 h-[44px] bg-black z-50 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between h-full">
          <div className="flex items-center gap-8">
            <a href="#" className="text-[0.75rem] leading-[1.0] tracking-[-0.12px] text-white">
              
            </a>
            <div className="hidden md:flex gap-6">
              {navLinks.map((link) => (
                <NavLink key={link.label} {...link} />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[0.75rem] leading-[1.0] tracking-[-0.12px] text-white">
              Search
            </a>
            <a href="#" className="text-[0.75rem] leading-[1.0] tracking-[-0.12px] text-white">
              Bag
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-[44px]">
        {/* Product Tile Light */}
        <section className="bg-white text-[#1d1d1f] py-[80px] relative overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-6 text-center">
            <h1 className="text-[40px] leading-[1.1] font-[600] tracking-[0] mb-[24px]">
              iPhone 17 Pro
            </h1>
            <p className="text-[28px] leading-[1.14] font-[400] tracking-[0.196px] mb-[32px]">
              Designed for Apple Intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-[12px] justify-center items-center">
              <a
                href="#"
                className="bg-[#0066cc] text-white font-[400] text-[17px] leading-[1.47] tracking-[-0.374px] rounded-[9999px] px-[22px] py-[11px] transition-transform active:scale-[0.95]"
              >
                Learn more
              </a>
              <a
                href="#"
                className="bg-white text-[#0066cc] border border-[#0066cc] font-[400] text-[17px] leading-[1.47] tracking-[-0.374px] rounded-[9999px] px-[22px] py-[11px] transition-transform active:scale-[0.95]"
              >
                Buy
              </a>
            </div>
            <div className="mt-[64px]">
              <div className="inline-block rounded-[5px] overflow-hidden shadow-[0_3px_5px_30px_rgba(0,0,0,0.22)]">
                <Image
                  src="/next.svg"
                  alt="iPhone 17 Pro"
                  fill
                  sizes="100vw"
                  className="object-cover w-full h-[400px] bg-[#272729]"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Product Tile Dark */}
        <section className="bg-[#272729] text-white py-[80px] relative overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-6 text-center">
            <h1 className="text-[40px] leading-[1.1] font-[600] tracking-[0] mb-[24px]">
              iPhone 17
            </h1>
            <p className="text-[28px] leading-[1.14] font-[400] tracking-[0.196px] mb-[32px]">
              Big style. Small price.
            </p>
            <div className="flex flex-col sm:flex-row gap-[12px] justify-center items-center">
              <a
                href="#"
                className="bg-[#0066cc] text-white font-[400] text-[17px] leading-[1.47] tracking-[-0.374px] rounded-[9999px] px-[22px] py-[11px] transition-transform active:scale-[0.95]"
              >
                Learn more
              </a>
              <a
                href="#"
                className="bg-[#0066cc] text-white font-[400] text-[17px] leading-[1.47] tracking-[-0.374px] rounded-[9999px] px-[22px] py-[11px] transition-transform active:scale-[0.95]"
              >
                Buy
              </a>
            </div>
            <div className="mt-[64px]">
              <div className="inline-block rounded-[5px] overflow-hidden shadow-[0_3px_5px_30px_rgba(0,0,0,0.22)]">
                <Image
                  src="/next.svg"
                  alt="iPhone 17"
                  fill
                  sizes="100vw"
                  className="object-cover w-full h-[400px] bg-[#272729]"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Product Tile Parchment */}
        <section className="bg-[#f5f5f7] text-[#1d1d1f] py-[80px] relative overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-6 text-center">
            <h1 className="text-[40px] leading-[1.1] font-[600] tracking-[0] mb-[24px]">
              Apple Watch Series 11
            </h1>
            <p className="text-[28px] leading-[1.14] font-[400] tracking-[0.196px] mb-[32px]">
              The future of health on your wrist.
            </p>
            <div className="flex flex-col sm:flex-row gap-[12px] justify-center items-center">
              <a
                href="#"
                className="bg-[#0066cc] text-white font-[400] text-[17px] leading-[1.47] tracking-[-0.374px] rounded-[9999px] px-[22px] py-[11px] transition-transform active:scale-[0.95]"
              >
                Learn more
              </a>
              <a
                href="#"
                className="bg-[#fafafc] text-[#333333] border border-[#f0f0f0] font-[400] text-[14px] leading-[1.43] tracking-[-0.224px] rounded-[11px] px-[14px] py-[8px] transition-transform active:scale-[0.95]"
              >
                Order today
              </a>
            </div>
            <div className="mt-[64px]">
              <div className="inline-block rounded-[5px] overflow-hidden shadow-[0_3px_5px_30px_rgba(0,0,0,0.22)]">
                <Image
                  src="/next.svg"
                  alt="Apple Watch Series 11"
                  fill
                  sizes="100vw"
                  className="object-cover w-full h-[400px] bg-[#f5f5f7]"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Store Grid */}
        <section className="bg-[#f5f5f7] text-[#1d1d1f] py-[80px]">
          <div className="max-w-[1440px] mx-auto px-6">
            <h2 className="text-[21px] leading-[1.19] font-[600] tracking-[0.231px] mb-[48px] text-center">
              Shop accessories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[24px]">
              {[
                { name: "AirPods Pro", price: "$249" },
                { name: "MagSafe Charger", price: "$39" },
                { name: "Apple Watch Band", price: "$49" },
                { name: "USB-C Cable", price: "$19" },
              ].map((item) => (
                <a
                  key={item.name}
                  href="#"
                  className="bg-white border border-[#e0e0e0] rounded-[18px] p-[24px] hover:border-[#0066cc]/50 transition-colors group"
                >
                  <div className="rounded-[8px] overflow-hidden mb-[16px] bg-[#f5f5f7] h-[64px] flex items-center justify-center group-hover:scale-[1.02] transition-transform">
                    <Image
                      src="/next.svg"
                      alt={item.name}
                      width={48}
                      height={48}
                      className="object-cover"
                      priority
                    />
                  </div>
                  <h3 className="text-[17px] leading-[1.24] font-[600] tracking-[-0.374px] mb-[4px]">
                    {item.name}
                  </h3>
                  <p className="text-[17px] leading-[1.47] font-[400] tracking-[-0.374px] mb-[8px]">
                    {item.price}
                  </p>
                  <a
                    href="#"
                    className="text-[#0066cc] font-[400] text-[17px] leading-[1.47] tracking-[-0.374px]"
                  >
                    Buy
                  </a>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#f5f5f7] text-[#333333] py-[64px]">
          <div className="max-w-[1440px] mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-[40px] mb-[40px]">
              <div>
                <h4 className="text-[14px] leading-[1.29] font-[600] tracking-[-0.224px] mb-[8px] text-[#1d1d1f]">
                  Shop and Learn
                </h4>
                <ul className="space-y-[16px] leading-[2.41]">
                  <li>
                    <a href="#" className="text-[#0066cc] font-[400] text-[17px] tracking-[-0.374px]">
                      Store
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-[#0066cc] font-[400] text-[17px] tracking-[-0.374px]">
                      Mac
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-[#0066cc] font-[400] text-[17px] tracking-[-0.374px]">
                      iPad
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-[#0066cc] font-[400] text-[17px] tracking-[-0.374px]">
                      iPhone
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] leading-[1.29] font-[600] tracking-[-0.224px] mb-[8px] text-[#1d1d1f]">
                  Account
                </h4>
                <ul className="space-y-[16px] leading-[2.41]">
                  <li>
                    <a href="#" className="text-[#0066cc] font-[400] text-[17px] tracking-[-0.374px]">
                      Manage Your Apple ID
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-[#0066cc] font-[400] text-[17px] tracking-[-0.374px]">
                      Apple Store Account
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-[#0066cc] font-[400] text-[17px] tracking-[-0.374px]">
                      iCloud.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-[12px] leading-[1.0] tracking-[-0.12px] text-[#7a7a7a]">
              Copyright © 2026 Apple Inc. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
