import Reveal from "./Reveal";
import StudioImage from "./StudioImage";

export default function FeaturesSection() {
  return (
    <div id="features" className="scroll-mt-12 bg-black">
      <section
        aria-labelledby="feature-anc-title"
        className="bg-[#050505]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <Reveal className="mb-16 flex flex-col gap-6 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[36rem]">
              <h2 className="display-title feature-intro-title">
                Every capability, refined.
              </h2>
            </div>
            <p className="feature-subtitle lg:max-w-[26rem] lg:text-right">
              Acoustic intelligence, personal health insights, and sculpted comfort
              engineered into one remarkably compact form.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="reveal-media lg:col-span-7">
              <div className="studio-frame studio-frame--seamless">
                <div className="relative aspect-[16/10] w-full bg-[#050505]">
                  <StudioImage
                    src="/images/hero/vmr-output-jpg-frames/ezgif-frame-001.jpg"
                    alt="AirPods Pro 3 sculpted acoustic housing and contoured silicone ear tip floating in a dark studio."
                    sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 58vw, 740px"
                    className="scale-[1.08] object-contain"
                    surface="elevated"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-5">
              <h3 id="feature-anc-title" className="display-title feature-title">
                Silence, elevated.
              </h3>
              <p className="feature-body">
                Driven by the Apple H2 chip and an updated acoustic seal, AirPods Pro 3
                continuously counter unwanted environmental sound — keeping you immersed
                in music, calls, and focus.
              </p>
              <div className="feature-meta-row">
                <span>Apple H2 Chip</span>
                <span>Up to 8 hrs listening with ANC</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="feature-adaptive-title"
        className="bg-black"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h3 id="feature-adaptive-title" className="display-title feature-title">
                Tuned to the world around you.
              </h3>
              <p className="feature-subtitle">
                Seamless transitions between quiet isolation and natural awareness.
              </p>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="feature-body lg:ml-auto lg:mt-0 lg:text-right">
                Adaptive Audio dynamically blends Active Noise Cancellation and
                Transparency mode as your environment shifts, while Conversation Awareness
                lowers media volume when you speak with someone nearby.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="reveal-media mt-12 md:mt-16">
            <div className="studio-frame studio-frame--seamless">
              <div className="relative aspect-[21/10] w-full bg-black">
                <StudioImage
                  src="/images/hero/vmr-output-jpg-frames/ezgif-frame-060.jpg"
                  alt="Panoramic exploded view of the AirPods Pro 3 internal acoustic driver, microphones, and H2 circuitry."
                  sizes="(max-width: 1280px) 100vw, 1184px"
                  className="scale-[1.06] object-contain"
                  surface="black"
                />
              </div>
            </div>
          </Reveal>

          <Reveal
            delayMs={160}
            className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-3 md:gap-12"
          >
            <div>
              <h4 className="text-[0.9375rem] font-medium tracking-[-0.01em] text-[var(--text-heading-secondary)]">
                Transparency Mode
              </h4>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-[var(--text-body)]">
                Lets outside sound flow in naturally so you stay aware of traffic,
                announcements, and conversations without removing your earbuds.
              </p>
            </div>
            <div>
              <h4 className="text-[0.9375rem] font-medium tracking-[-0.01em] text-[var(--text-heading-secondary)]">
                Conversation Awareness
              </h4>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-[var(--text-body)]">
                Recognizes when you begin speaking, gently lowering media playback and
                enhancing voices directly in front of you.
              </p>
            </div>
            <div>
              <h4 className="text-[0.9375rem] font-medium tracking-[-0.01em] text-[var(--text-heading-secondary)]">
                Live Translation
              </h4>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-[var(--text-body)]">
                Supports real-time conversational translation powered by Apple
                Intelligence on compatible iPhone models. Language and regional
                availability vary.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="feature-heart-title"
        className="bg-[#050505]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-5">
              <h3 id="feature-heart-title" className="display-title feature-title">
                In-ear insight for every workout.
              </h3>
              <p className="feature-subtitle">
                Built-in heart rate sensing directly inside your AirPods.
              </p>
              <p className="feature-body">
                Integrated optical sensors measure your heart rate and help track calories
                burned during workouts when paired with the Fitness app on a compatible
                iPhone.
              </p>

              <div className="mt-10 flex items-baseline gap-4">
                <span className="display-title shrink-0 whitespace-nowrap text-[2.25rem] font-semibold tracking-[-0.03em] text-[var(--text-heading-primary)] md:text-[2.75rem]">
                  6.5 hrs
                </span>
                <span className="text-[0.8125rem] leading-[1.45] text-[var(--text-subtitle)]">
                  Continuous listening with heart rate sensing active.
                </span>
              </div>

              <p className="mt-5 text-[0.75rem] leading-[1.6] text-[var(--text-footnote)]">
                Designed for general fitness and wellness tracking; not intended for
                medical diagnosis or clinical monitoring.
              </p>
            </Reveal>

            <Reveal delayMs={120} className="reveal-media order-1 lg:order-2 lg:col-span-7">
              <div className="studio-frame studio-frame--seamless">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                  <StudioImage
                    src="/images/hero/vmr-output-jpg-frames/ezgif-frame-001.jpg"
                    alt="Macro exploded engineering view highlighting the compact internal sensor and circuit architecture of AirPods Pro 3."
                    sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 58vw, 740px"
                    className="scale-[1.18] object-cover object-[58%_50%]"
                    surface="elevated"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="feature-hearing-title"
        className="bg-black"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col justify-between lg:col-span-4">
              <div>
                <h3 id="feature-hearing-title" className="display-title feature-title">
                  Thoughtful care for how you hear.
                </h3>
                <p className="feature-subtitle">
                  Prevention, awareness, and assistance designed into everyday listening.
                </p>
              </div>

              <p className="mt-10 text-[0.75rem] leading-[1.7] text-[var(--text-footnote)] lg:mt-16">
                Hearing Test, Hearing Aid, and Hearing Protection feature availability
                varies by country or region and requires a compatible Apple device running
                supported software. Not a substitute for professional medical advice or
                diagnosis.
              </p>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-8">
              <div className="feature-row">
                <div className="feature-row-label">Hearing Protection</div>
                <div className="feature-row-content">
                  <h4 className="text-[1.125rem] font-medium tracking-[-0.015em] text-[var(--text-heading-secondary)]">
                    Active Loud Sound Reduction
                  </h4>
                  <p className="mt-2 max-w-[38rem] text-[0.9375rem] leading-[1.65] text-[var(--text-body)]">
                    Helps reduce exposure to sudden, high-decibel environmental noises
                    while preserving the natural character of what you are listening to.
                  </p>
                </div>
              </div>

              <div className="feature-row">
                <div className="feature-row-label">Hearing Test</div>
                <div className="feature-row-content">
                  <h4 className="text-[1.125rem] font-medium tracking-[-0.015em] text-[var(--text-heading-secondary)]">
                    Scientifically Validated Check
                  </h4>
                  <p className="mt-2 max-w-[38rem] text-[0.9375rem] leading-[1.65] text-[var(--text-body)]">
                    Take a convenient hearing check from home with a compatible iPhone or
                    iPad to better understand your personal hearing profile.
                  </p>
                </div>
              </div>

              <div className="feature-row">
                <div className="feature-row-label">Hearing Aid</div>
                <div className="feature-row-content">
                  <h4 className="text-[1.125rem] font-medium tracking-[-0.015em] text-[var(--text-heading-secondary)]">
                    Personalized Sound Assistance
                  </h4>
                  <p className="mt-2 max-w-[38rem] text-[0.9375rem] leading-[1.65] text-[var(--text-body)]">
                    Intended to assist adults with perceived mild to moderate hearing loss
                    by applying personalized acoustic adjustments across conversations,
                    music, and calls.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section
        id="design"
        aria-labelledby="feature-design-title"
        className="bg-[#050505]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="reveal-media lg:col-span-7">
              <div className="studio-frame studio-frame--seamless">
                <div className="relative aspect-[16/10] w-full bg-[#050505]">
                  <StudioImage
                    src="/images/hero/vmr-output-jpg-frames/ezgif-frame-030.jpg"
                    alt="Close-up studio view of the AirPods Pro 3 contoured silicone ear tip and seamless sculpted exterior."
                    sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 58vw, 740px"
                    className="scale-[1.1] object-contain"
                    surface="elevated"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-5">
              <h3 id="feature-design-title" className="display-title feature-title">
                Made to move with you.
              </h3>
              <p className="feature-subtitle">
                Sculpted ergonomics paired with the MagSafe Charging Case (USB-C).
              </p>
              <p className="feature-body">
                Five silicone ear tip sizes provide a secure, personalized acoustic seal.
                Both the earbuds and MagSafe Charging Case are built for everyday
                resilience, complete with a built-in case speaker, lanyard loop, and
                Precision Finding via Find My.
              </p>
            </Reveal>
          </div>

          <Reveal
            delayMs={180}
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-20 md:gap-10"
          >
            <div>
              <p className="text-[0.75rem] font-medium tracking-[0.12em] uppercase text-[var(--text-footnote)]">
                Acoustic Fit
              </p>
              <p className="mt-2 text-[0.9375rem] font-medium text-[var(--text-heading-secondary)]">
                Five Ear Tip Sizes · XXS to L
              </p>
            </div>
            <div>
              <p className="text-[0.75rem] font-medium tracking-[0.12em] uppercase text-[var(--text-footnote)]">
                Durability
              </p>
              <p className="mt-2 text-[0.9375rem] font-medium text-[var(--text-heading-secondary)]">
                IP57 Dust, Sweat &amp; Water Resistant
              </p>
            </div>
            <div>
              <p className="text-[0.75rem] font-medium tracking-[0.12em] uppercase text-[var(--text-footnote)]">
                MagSafe Charging Case (USB-C)
              </p>
              <p className="mt-2 text-[0.9375rem] font-medium text-[var(--text-heading-secondary)]">
                Up to 24 hrs Total Listening · Find My
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
