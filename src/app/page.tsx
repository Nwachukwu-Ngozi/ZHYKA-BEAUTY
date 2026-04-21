"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15,
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observerInstance.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#faf9f6]/80 glass-nav shadow-[0_12px_40px_rgba(26,28,26,0.04)] px-12 py-6 flex justify-between items-center transition-all duration-500">
        <div className="flex items-center gap-12">
          <span className="text-3xl font-headline tracking-[0.3em] text-primary">
            ZHYKA
          </span>
          <div className="hidden md:flex items-center gap-8">
            <a
              className="font-headline tracking-[0.15em] uppercase text-xs text-primary font-semibold border-b border-primary/30 pb-1"
              href="#collections"
            >
              Collections
            </a>
            <a
              className="font-headline tracking-[0.15em] uppercase text-xs text-on-surface/60 hover:text-primary transition-all duration-500"
              href="#philosophy"
            >
              Philosophy
            </a>
            <a
              className="font-headline tracking-[0.15em] uppercase text-xs text-on-surface/60 hover:text-primary transition-all duration-500"
              href="#artistry"
            >
              Artistry
            </a>
            <a
              className="font-headline tracking-[0.15em] uppercase text-xs text-on-surface/60 hover:text-primary transition-all duration-500"
              href="#atelier"
            >
              Atelier
            </a>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button
            className="material-symbols-outlined text-primary scale-100 active:scale-95 transition-transform"
            data-icon="search"
          >
            search
          </button>
          <button
            className="material-symbols-outlined text-primary scale-100 active:scale-95 transition-transform"
            data-icon="shopping_bag"
          >
            shopping_bag
          </button>
        </div>
      </nav>

      <main className="pt-24 overflow-x-hidden">
        {/* Header Branding Section */}
        <header className="w-full text-center py-12 flex flex-col items-center">
          <span className="font-headline italic text-on-surface-variant tracking-[0.4em] uppercase text-sm mb-2">
            Luminous
          </span>
          <h1 className="font-headline text-6xl md:text-8xl tracking-[0.2em] text-primary-fixed-dim font-bold drop-shadow-sm">
            ZHYKA BEAUTY
          </h1>
        </header>

        {/* Hero Section: The Four Models */}
        <section className="w-full px-4 md:px-0 mb-4">
          <div className="grid grid-cols-4 gap-1 h-[614px] md:h-[819px]">
            <div className="relative overflow-hidden group">
              <img
                className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-[2s] group-hover:scale-110"
                data-alt="close up of fair skinned woman face and neck with luminous skin looking directly forward soft focus editorial style"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcm_Rh_cuL8Fk2AfH6iHwUfdgETQz3s7JJS7pIfSNPZQAmvwuBaciDrRQYX0AaWQV9261EnYgFWm8KvZyioOybeit48uS4I3mGqkhYkc8vEeAoslYQDpet8pdWf4rR4pckS5JQlgFc3emEZSHC6j0As6ugu8jDyH_vWjXvNgAmw0KT1sXfE7zvn20RM-3dCmkgI72ZgdfdhUJapRy_msA_OYxF5xtwKJaYeyt8ULQI2_DDbbB3LPK9qSix4CIQVMkFL6G-SMRFUZY"
              />
            </div>
            <div className="relative overflow-hidden group">
              <img
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                data-alt="close up of fair skinned woman with high fashion glow looking slightly to the side emphasis on neck and jawline"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJxPnV5epZ4HFpS90PXWYR0VM1KpPV4s1cokZj-e7LLt854v4eAm9vf3WcrGlSisoDkX3lVNqKkukLlAPoNq8oZrHnp4mUt2QtiM3BYbj3V6WYkC9piUJ8ehW3ce68fNgrApsda3zRcUXk6Dvm_-JV_NToenhkseoJPHix_ra39z2UDTKkuNkixim5eEUhfi60mNojZYAoCQVEIlaCX3WIYD7aSX-rXGr9PY5rqBGmz3CyOoItSAmy5NCEfWSLCrjtFN2XhpMKp40"
              />
            </div>
            <div className="relative overflow-hidden group">
              <img
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                data-alt="close up of dark skinned woman face looking sideways with elegant profile luminous skin gold lighting high end beauty"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC14qzfk6WeYUm5umDEotHrzyzRu8LLVyWV7kG-XPiNA84QVU4LMqRjnJ4X3YxhStOnxpFDlzmET9U7Om7jzsE_BbPfNsMR0gm9Ua3OULR4MmQKR657OK8IsD9GfjHE9yboVEdvUQOhPybmeWp0W7zcZmKbHzRhSHGBOek4JI1aA9uB1_6Mu6_eUOd-AWDqHkSD2gmi1nBfATJI6G9cgGYHKrHk0b2EGtMPeZO5zKp-Vm2Gz28D9kK9c96x6ZeDwHRp_-ZmBAoNzYA"
              />
            </div>
            <div className="relative overflow-hidden group">
              <img
                className="w-full h-full object-cover grayscale-[0.1] transition-transform duration-[2s] group-hover:scale-110"
                data-alt="close up of fair skinned woman with porcelain skin looking forward with soft gaze minimal makeup expensive aesthetic"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSqSsQg7yDg6P3bNvRgXRGiCrJZsU9WO1gEXqLqbyAUitZxz1-b-UEd-G-sap_-tBAlbpNBft3UGKNjzTKIRW_EghcXvXin4zrl-PiJZC3tjI-ncCjeuONX1hP1oTgCbG3R04sqx3kVL_DTKMic2piHxt_dAg3lUZHt5lFwablGnk_IZs5svv8niCLgxDbbKCF37I2r7HaOrFdWqcpuHhDaaOg806tfqkkkw_v2BaXUN1V4Ew5sSrod29ep0SlOd1EczZANdytLww"
              />
            </div>
          </div>
        </section>

        {/* Zhyka Philosophy Section */}
        <section
          id="philosophy"
          className="scroll-reveal relative py-24 px-12 flex flex-col items-center justify-center overflow-hidden bg-surface-container-low"
        >
          {/* Decorative mesh gradient background */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(circle at 20% 30%, #ffe7a7 0%, transparent 40%), radial-gradient(circle at 80% 70%, #fbdbde 0%, transparent 40%)",
            }}
          ></div>
          <div className="relative z-10 max-w-4xl text-center space-y-8">
            <span className="font-label tracking-[0.2em] text-primary uppercase text-xs">
              Our Philosophy
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface leading-tight italic">
              Radiance is not applied; it is revealed. We believe in makeup that
              breathes with the soul.
            </h2>
            <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto leading-[1.8]">
              Zhyka was founded on the principle of minimal intervention for
              maximum impact. Every formula is a bridge between advanced
              skincare science and the timeless artistry of the atelier.
            </p>
            <div className="pt-8">
              <button className="px-10 py-4 bg-primary text-on-primary font-label text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
                The Full Manifesto
              </button>
            </div>
          </div>
        </section>

        {/* Curated Collection: 12 Products */}
        <section
          id="collections"
          className="scroll-reveal py-20 px-4 md:px-12 bg-surface"
        >
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-headline text-3xl text-on-surface tracking-wide">
                Curated Collection
              </h2>
              <p className="font-body text-sm text-on-surface-variant mt-2">
                Essential artistry for the modern canvas.
              </p>
            </div>
            <a
              className="font-label text-xs tracking-widest uppercase border-b border-primary-fixed-dim pb-1 text-primary"
              href="#"
            >
              View All
            </a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {/* Product 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="luxury glass foundation bottle with gold cap on minimalist stone pedestal warm lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBw34vnnYzcaC0BJPQjI9WpVZaDIQKBecxW_BOkknXY8qmpabCC1iJvk3hcHZDeCG7rah_rgEixrwFFYYEDW8JBDH95yxCWucyd7rQwZBB3GB0iisnieWj2QNVwoyK0CX2zdQE37O_Wd6Ab4Bc3TrrB9A4yNDdUjjz_asO69lRyEfmnS9fxLqhtxXVNpeB0ETl6eBq8gtOg6TJ3CEj8o_F1a-rMSB4zZqKStXBed8DKoTX8wi3END-rscvMkwqkvxdPE5iDfLnUyUw"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Luminous Base
                </span>
                <h3 className="font-headline text-lg">Silk Veil Foundation</h3>
                <p className="font-body text-sm text-primary">$82.00</p>
              </div>
            </div>
            {/* Product 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="elegant gold lipstick case open showing deep crimson shade soft focus background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPk6zfn6DstAapW77zbj2zI5C_-j5cXP-y2DF1hA2FZ6HJqsqU1glUQaNP3yczLlM_fOVh623KJ4XhTttT5_VGyXe8p24JhiCl4A8kGyxsnmOZ9txezYtie8-HnQrKiAb-UjvzjM1fjjWK7ogicEm2H7S7umXeGC9DqxI7g7fLQWHSJrKTbYsQFVEx8aPTM_zMthEppX1L53pkgs581AYd2tbn6tC7OEGBzL-o1bldXw25P9EQXJfYSE94RsgbcqV_V336WiZbue0"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Lip Artistry
                </span>
                <h3 className="font-headline text-lg">Velvet Matte Bullet</h3>
                <p className="font-body text-sm text-primary">$48.00</p>
              </div>
            </div>
            {/* Product 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="minimalist skin serum glass bottle with dropper aesthetic bathroom setting soft light"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbhn8fxyMe0KuZfkSF0AS79ArDhdYopEPPtsPdE2OK7g2ztslJdx3aZTZKdzH4NJmWX8diV8TnFWVOUdKJhNcus7yaoEbdPJrUfqwrfsYh20JAit-ivI5n6B_-8AJ8hKXTimuD8OPp6pO8BeaA1S90ZSUicLP4SxIm4_wYDSpclCH2TS6uicOMyqqiXG9Oa9ignEjzahDzBlLekkMKUZBd3ABTTa8pH9FHhEtWYv_QTBAA3dJK1c6C84IM0iXHiB7p2ExH71e8XTo"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Prep & Prime
                </span>
                <h3 className="font-headline text-lg">Dew Drop Elixir</h3>
                <p className="font-body text-sm text-primary">$95.00</p>
              </div>
            </div>
            {/* Product 4 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="bronzer powder compact open with ornate gold detailing warm sun rays lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy2lZiMsg_-wLmHmv0tqKdpALIpMWpwl1BDrew8h-_Ysa6IZ5WOYTPdn7y4rDPdYdBufdtl8dArK910z2N6L-AC2t19VFdlfl2PCRZHSrcFpm7uTZ9sVGU4vl258nXPaZTcXLsST4DE9a1WAfBEKMQaeWi9rMgZjEWUofC0NwsRssuocJhGE_XdEtwhwCQs8FR3BR4iRfwHSU81YC4KdWfTpuc72sfHJoXc-JRDBy3OxSX8IwpkeT5y_bw0h4mGKiLGyhNWYcFxKc"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Sun Sculpt
                </span>
                <h3 className="font-headline text-lg">Terracotta Glow</h3>
                <p className="font-body text-sm text-primary">$64.00</p>
              </div>
            </div>
            {/* Product 5 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="high end mascara tube in sleek black and gold casing editorial layout"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO4Lm45LzartXvtI2UrE2r-dTtyAe2YmpFga6Oyeu72fFkaLXWu3bFqoQguFGb7iag39lzaukFkAEtNBP7U_ZWLURdx1mv49Z9BI6G2zGBOFh4bekZJcBeJhcprA-QumUNMpzP96EwElNFDXb-sSiEnYrgjchzCxF-BmuX3hScH7jHj_mi3nIJ1GFm5Z46ZR7m_Gv-zXi_ugXzrzJIyopj5-rJipgfRcHgkUQ5Ywz-sqz450GiIXOm1Pv-HvBU4O9BNeKrUnUMSCk"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Eye Atelier
                </span>
                <h3 className="font-headline text-lg">Infinite Lash Wand</h3>
                <p className="font-body text-sm text-primary">$42.00</p>
              </div>
            </div>
            {/* Product 6 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="liquid highlighter bottle reflecting light on silk fabric texture"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3xBGHSgVtZvp1vWPEK4IdzLJX6_oszDBPDsvhraarTmAvRsyBuZlAf6p-Jt1qILuihN3xcWniaWRGGJtiNyKPPCmVnSUbkU4HORh6au9Vok5NAawnMKDeUjWyZWX7REn055jrVuZyEVm5gvphUhLD3Z9JQEa1YYAU5AF-4gUlYppf_gM7F_YBgM8BQKkD5xk13mu8zcndG_3pmBpRgg_b9Y8BO0eM0EzRZoalNvkuwVpQq2lQEhomkAnklGQyNWkI0HGcqGOBNQ0"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Illumination
                </span>
                <h3 className="font-headline text-lg">Celestial Drops</h3>
                <p className="font-body text-sm text-primary">$55.00</p>
              </div>
            </div>
            {/* Product 7 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="cream blush pot with swirl texture on marble surface"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuATHAClunvVRV1Hwa2T3YSgxHFREDeeLNYRWTT7_HnCuQXzsX64YaBnXM-BialkJ03E01IfDAGhF4Y8SDmDCyG5OgJZU34iDtykZOyCSCX8mnLrpTAFc57kurxhYvlbjpYBLfsZwL32bQcIy9WJ3coEiSduWxIwtgIiiHb1eeZs4Na7RpDaphm56wPiIPb0e7vK8ZmZ8-o4Mfw4KlO5Esc3yb0ng_NXxnCoYv3BOriNZ8dPaecu_WCZ-8UL0wFStKugt9MSDTxAk-o"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Cheek Color
                </span>
                <h3 className="font-headline text-lg">Silk Rose Blush</h3>
                <p className="font-body text-sm text-primary">$38.00</p>
              </div>
            </div>
            {/* Product 8 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="eyeshadow palette with nude and shimmer tones open on ivory cloth"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOMLDVWB88toILmxqkFk0b31UzEd2eqaYdLve4Z5_H0W5JAbqS-hlhg3ShISIrbalx05m6T7IQVL85I8DjfhBHuDhGOvP3zccE4ka_TX9DYkuo7TVkFFdmTFaOUGeo_wKeQS187BcOJwMdMr8ZiWxzUW7qSjxwcmZo0iyokwvh7hVGcZ9l0kPtgmNW4b9joJgRywMZ0rWsbNpkWIZuam03pb9e4X8eTIAgefYAmnarP3Mj0VLGZ4oJZKPfKyXJRUQjczz73wvCxU8"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Eye Atelier
                </span>
                <h3 className="font-headline text-lg">Desert Rose Palette</h3>
                <p className="font-body text-sm text-primary">$120.00</p>
              </div>
            </div>
            {/* Product 9 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="concealer tube with gold cap floating over soft beige background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA6AbHt_m-OIxM4XRTlGGItNBB_AewDLDbuNRj5VIN9EnK-MebRGnuZQode80_rHnHMC64kHhRevvug0ghna_fhRawuCgb7r3gPacrk3zpL28b5HiVGdDgZsHKAwr4-j98mPTc4XbHnmpYrp8hmSGuFm7m1l_-pO9ZiPLhw2HnVKxm2nnX6LnPNMqi6Ftf8k3ApYThNhbtOK_rot1OBazhb3oDH-K73MatTDZjZuZ6b45Kf_mGiOzTBvCOQnF5QzRh6ZVNYe7QBLU"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Luminous Base
                </span>
                <h3 className="font-headline text-lg">Radiant Concealer</h3>
                <p className="font-body text-sm text-primary">$34.00</p>
              </div>
            </div>
            {/* Product 10 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="luxury makeup brush set with gold ferrules and soft white bristles"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE49KNQBd7JG6FtY06a5mj-zdo1myrwYTGehkU7W7dpt2M7wAvFDb3RwlWtdDLci6w5aKHH0A-R6tClULQypldCzobyZXvvO6prdiLo4ZeBnpXWTSyCtATqaq7dOpxWXFwZIk6H16RKZDpC6FdVksQ3M_sKf2vTDxYfxZUsflBCFIu_nC86GNcCJYdIpYEe5o7XA3zm7o8DgtDYR1ZLkMBDeri9kAdefacYWGGdWbukmt4gq012upVH6J98-07gx43BGKWICeywzI"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Artistry Tools
                </span>
                <h3 className="font-headline text-lg">Master Veil Brushes</h3>
                <p className="font-body text-sm text-primary">$180.00</p>
              </div>
            </div>
            {/* Product 11 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="loose finishing powder jar with gold lid puff applicator visible"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5ZSZ1hv0RpJZrVB3HLCNEDSniZABQGL538aByJj2kERiy18BrnnHUQQvJsqfZtuX-IXFbmoLYJx0xiZA2gZX_s_jGWm-4wURFScusRuGlLYzjRvhYp0k6PTIPPriRLUG4r-MdRdPiysD6cl0rPsWaVdtrWKpLfeEqM_2a--Gpqo3dtkRzwdXuGvBVLml6NQ-GJdJRcr3I9AfJtlYS09bV3_f3vH8zZvZLG-ZXylxMMyfRvcKAZArXQ3s10TGvrW_YYH-J9st6Ss8"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Luminous Base
                </span>
                <h3 className="font-headline text-lg">Cloud Mist Powder</h3>
                <p className="font-body text-sm text-primary">$52.00</p>
              </div>
            </div>
            {/* Product 12 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="lip oil bottle with glass applicator and golden oil inside"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXKaSCNt-F8MglmZrjzgAaHMbB1F6CPArDIVWTZ93bsThTTTlCzpJP2QBRLVJduzOlQ44Ucvj3wTT8GiFvbITBQm79PXo-eORO-yMTA9h_FBcsrLeP-_mrU4TRnLThwoHRQQI1S6Uvnb6vozWeD29Hv83MQ3CB95HEAAlbgM22t5vix6v4VsbBdpeIxeI5t3h6TYiL6Z4N4Kucxf2kd-jTe1p1mMf0dcSnWHNN3Lo9vMyHSZGUqUyrQHyyehvZep5XiqPD3tCJJEw"
                />
              </div>
              <div className="space-y-1">
                <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                  Lip Artistry
                </span>
                <h3 className="font-headline text-lg">Crystal Glaze Oil</h3>
                <p className="font-body text-sm text-primary">$32.00</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="artistry"
          className="scroll-reveal py-12 px-4 md:px-12 bg-surface-container-high"
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="flex text-primary">
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <p className="font-headline italic text-xl">
                "The Silk Veil Foundation doesn't feel like makeup. It feels
                like a second skin that caught the best light of the day."
              </p>
              <p className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                - Elena V., Paris
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex text-primary">
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <p className="font-headline italic text-xl">
                "Unrivaled elegance. The packaging alone is a work of art, but
                the formulas are what truly sets Zhyka apart."
              </p>
              <p className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                - Marcus L., New York
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex text-primary">
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <p className="font-headline italic text-xl">
                "I have never found a palette that blends so seamlessly. It is
                effortless luxury for the everyday woman."
              </p>
              <p className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                - Sophia C., London
              </p>
            </div>
          </div>
        </section>

        {/* Contact / Newsletter Section */}
        <section
          id="atelier"
          className="scroll-reveal py-20 px-4 md:px-12 bg-surface text-center"
        >
          <div className="max-w-2xl mx-auto space-y-10">
            <h2 className="font-headline text-4xl text-on-surface">
              Join the Atelier
            </h2>
            <p className="font-body text-on-surface-variant leading-relaxed">
              Receive exclusive previews of new collections and artistry insights
              from our founders.
            </p>
            <form className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 w-full text-left">
                <label
                  className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant mb-2 block"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-colors py-2 px-0 text-on-surface placeholder-on-surface-variant/40"
                  id="email"
                  placeholder="your@email.com"
                  type="email"
                />
              </div>
              <button
                className="w-full md:w-auto px-12 py-4 bg-primary text-on-primary font-label text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-primary/20"
                type="submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low py-20 px-4 flex flex-col items-center gap-8 text-center border-t-0">
        <span className="font-headline text-xl tracking-widest text-primary">
          ZHYKA BEAUTY
        </span>
        <div className="flex flex-wrap justify-center gap-10">
          <a
            className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40 hover:text-primary transition-opacity"
            href="#"
          >
            Privacy
          </a>
          <a
            className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40 hover:text-primary transition-opacity"
            href="#"
          >
            Terms
          </a>
          <a
            className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40 hover:text-primary transition-opacity"
            href="#"
          >
            Shipping
          </a>
          <a
            className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40 hover:text-primary transition-opacity underline-offset-8 decoration-primary-fixed-dim"
            href="#"
          >
            Artistry Inquiry
          </a>
        </div>
        <p className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40 mt-8">
          © 2024 ZHYKA BEAUTY. REFINING RADIANCE.
        </p>
      </footer>
    </>
  );
}
