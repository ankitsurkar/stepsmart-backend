import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PmxHeader, PmxFooter } from './PmxChrome';

const PHILOSOPHY_PILLARS = [
  {
    num: '01',
    title: 'Learn through play',
    desc: 'Curiosity over compulsion.',
    badgeBg: 'bg-[#FEF08A]',
    span: 'lg:col-span-2',
  },
  {
    num: '02',
    title: 'Grow through doing',
    desc: 'Experience over consumption.',
    badgeBg: 'bg-[#E0F2FE]',
    span: 'lg:col-span-2',
  },
  {
    num: '03',
    title: 'Evolve through feedback',
    desc: 'Human guidance over automated validation alone.',
    badgeBg: 'bg-[#D1FAE5]',
    span: 'lg:col-span-2',
  },
  {
    num: '04',
    title: 'Progress with purpose',
    desc: 'Capabilities over course completion.',
    badgeBg: 'bg-[#EDE9FE]',
    span: 'lg:col-span-3',
  },
  {
    num: '05',
    title: 'Become career-ready',
    desc: 'Demonstrable skills over certificates alone.',
    badgeBg: 'bg-[#FEE2E2]',
    span: 'sm:col-span-2 lg:col-span-3',
  },
];

export function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF7] text-[#141413] font-['Plus_Jakarta_Sans',sans-serif] flex flex-col">
      <PmxHeader />

      <main id="main-content" className="flex-1">
        {/* About Us Hero & Story */}
        <section className="py-16 md:py-24 bg-[#FAF9F5] border-b-2 border-[#141413]">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-14">
              <div className="inline-block mb-4">
                <span className="bg-[#FEF08A] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] rotate-[-1deg] inline-block select-none">
                  ABOUT US
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-[#141413] leading-tight tracking-tight max-w-4xl mx-auto">
                Stepsmart is not just a learning platform.{' '}
                <span className="inline-block bg-[#FEF08A] border-2 border-[#141413] rounded-xl px-3.5 py-0.5 rotate-[-1deg] shadow-[0px_3px_0px_0px_#141413]">
                  It is an experience
                </span>{' '}
                designed to help you grow in what you love.
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-[#141413] p-8 sm:p-10 shadow-[0px_5px_0px_0px_#141413] flex flex-col justify-between text-left space-y-6">
                <div className="space-y-5 text-base sm:text-lg font-medium text-[#141413]/90 leading-relaxed">
                  <p>
                    We believe learning shouldn&apos;t require constant external motivation. It should spark curiosity, excitement and a desire to get better. That&apos;s why we bring together the engagement of play, the practicality of real-world challenges and the depth of human guidance.
                  </p>
                  <p>
                    At Stepsmart, you don&apos;t simply consume knowledge. You explore, solve, experiment, make mistakes, receive feedback from experienced professionals and evolve with every step.
                  </p>
                </div>

                <div className="bg-[#E0F2FE] rounded-2xl border-2 border-[#141413] p-5 sm:p-6 shadow-[0px_3px_0px_0px_#141413]">
                  <p className="font-extrabold text-[#141413] text-base sm:text-lg leading-relaxed">
                    Our goal is to bridge the gap between knowing something, being capable of doing it and having the confidence to demonstrate it in the real world.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#188ab2] text-white rounded-3xl border-2 border-[#141413] p-8 sm:p-10 shadow-[0px_5px_0px_0px_#141413] flex flex-col justify-between text-left">
                <div>
                  <span className="inline-block bg-[#FEF08A] text-[#141413] rounded-full border-2 border-[#141413] px-3 py-1 font-mono font-black text-[11px] uppercase shadow-[2px_2px_0px_0px_#141413] mb-6 select-none">
                    OUR STARTING POINT
                  </span>
                  <p className="text-base sm:text-lg font-bold leading-relaxed text-white">
                    We are beginning this journey with Product Management — helping aspiring product professionals develop product thinking, build practical capabilities and prepare themselves for interviews and real-world product roles.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t-2 border-white/25">
                  <p className="font-black text-[#FEF08A] text-base sm:text-lg leading-relaxed">
                    Because learning should not just be about completing a course. It should be about becoming more capable with every experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stepsmart Philosophy */}
        <section className="py-16 md:py-24 bg-white border-b-2 border-[#141413]">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-12">
              <div className="inline-block mb-3">
                <span className="bg-[#E0F2FE] rounded-full border-2 border-[#141413] px-4 py-1 font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#141413] rotate-[-1deg] inline-block select-none">
                  HOW WE THINK
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-[#141413] tracking-tight">
                Stepsmart{' '}
                <span className="inline-block bg-[#FEF08A] border-2 border-[#141413] rounded-xl px-3.5 py-0.5 rotate-[1deg] shadow-[0px_3px_0px_0px_#141413]">
                  Philosophy
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 text-left">
              {PHILOSOPHY_PILLARS.map((item) => (
                <div
                  key={item.num}
                  className={`${item.span} bg-[#FDFCF7] rounded-2xl border-2 border-[#141413] p-6 sm:p-7 shadow-[0px_4px_0px_0px_#141413] hover:-translate-y-1 hover:shadow-[0px_6px_0px_0px_#141413] transition-all flex flex-col justify-between`}
                >
                  <div>
                    <span
                      className={`inline-block ${item.badgeBg} text-[#141413] rounded-lg border-2 border-[#141413] px-2.5 py-0.5 font-mono font-black text-xs shadow-[1.5px_1.5px_0px_0px_#141413] mb-4 select-none`}
                    >
                      {item.num}
                    </span>
                    <h3 className="text-xl font-black text-[#141413] mb-1.5 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-[#141413]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 bg-[#FEF08A] rounded-3xl border-2 border-[#141413] p-8 sm:p-12 shadow-[0px_6px_0px_0px_#141413] flex flex-col md:flex-row items-center justify-between gap-6 text-left">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#141413] tracking-tight mb-2">
                  Ready to experience learning by doing?
                </h3>
                <p className="text-sm sm:text-base font-bold text-[#141413]/80">
                  Explore our Product Management cohorts or try a live interactive case simulation.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
                <Link
                  to="/case-simulator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#188ab2] hover:bg-[#0f6f8f] text-white px-6 py-3.5 rounded-full border-2 border-[#141413] font-black text-xs uppercase shadow-[0px_3px_0px_0px_#141413] hover:-translate-y-0.5 hover:shadow-[0px_5px_0px_0px_#141413] transition-all whitespace-nowrap"
                >
                  <span>Try Case Simulator</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#141413] px-6 py-3.5 rounded-full border-2 border-[#141413] font-black text-xs uppercase shadow-[0px_3px_0px_0px_#141413] hover:-translate-y-0.5 hover:shadow-[0px_5px_0px_0px_#141413] transition-all whitespace-nowrap"
                >
                  <span>Explore PM-X Accelerator</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PmxFooter />
    </div>
  );
}
