import React from "react";
import { CardSpotlight } from "@/components/ui/card-spotlight";

const AboutMe = () => {
  return (
    <section id="aboutme" className="w-full py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 md:mb-12 ml-12 sm:ml-16 md:ml-24 lg:ml-32 xl:ml-40">
        About <span className="text-blue-400">Me</span>
      </h1>
      <div className="my-20 flex flex-col lg:flex-row items-center justify-center w-full gap-6">
        <div className="relative inline-flex overflow-hidden rounded-[2.5rem] p-[1px] max-w-sm w-full">
          <span
            className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
           bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
          />
          <CardSpotlight className="w-full p-8 lg:h-[28rem] relative flex flex-col justify-between rounded-[41px]">
            <div>
              <AceternityIcon order="Who I Am" />
              <h3 className="text-2xl font-semibold relative z-20 mt-8 text-white mb-4">
                Senior Software QA Engineer @ Amadeus
              </h3>
              <p className="text-gray-400 relative z-20 text-base leading-relaxed">
                I am a Senior Software QA Engineer with hands-on experience designing
                and maintaining robust test automation frameworks for complex,
                distributed systems. I work closely with developers to ensure quality
                is built in—not tested in at the end.
              </p>
            </div>
          </CardSpotlight>
        </div>

        <div className="relative inline-flex overflow-hidden rounded-[2.5rem] p-[1px] max-w-sm w-full">
          <span
            className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
           bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
          />
          <CardSpotlight className="w-full p-8 lg:h-[28rem] relative flex flex-col justify-between rounded-[41px]">
            <div>
              <AceternityIcon order="How I Work" />
              <h3 className="text-2xl font-semibold relative z-20 mt-8 text-white mb-4">
                Quality as an Engineering Discipline
              </h3>
              <p className="text-gray-400 relative z-20 text-base leading-relaxed">
                My approach treats quality as a first-class engineering concern.
                I focus on early validation, reliable automation, and meaningful
                feedback loops across CI/CD pipelines.
              </p>
            </div>
          </CardSpotlight>
        </div>

        <div className="relative inline-flex overflow-hidden rounded-[2.5rem] p-[1px] max-w-sm w-full">
          <span
            className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
           bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
          />
          <CardSpotlight className="w-full p-8 lg:h-[28rem] relative flex flex-col justify-between rounded-[41px] ">
            <div>
              <AceternityIcon order="What I Focus On" />
              <h3 className="text-2xl font-semibold relative z-20 mt-8 text-white mb-4">
                Automation, Reliability, Impact
              </h3>
              <p className="text-gray-400 relative z-20 text-base leading-relaxed">
                I specialize in UI, API, and real-time system testing, with a strong
                emphasis on maintainability, performance, and test signal quality.
                My goal is always to reduce risk while accelerating delivery.
              </p>
            </div>
          </CardSpotlight>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div className="inline-flex">
      <div className="relative inline-flex overflow-hidden rounded-2xl p-[1px]">
        <span
          className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
         bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
        />
        <span
          className="inline-flex h-full w-full cursor-pointer items-center 
        justify-center rounded-2xl bg-slate-950 px-6 py-3 text-white backdrop-blur-3xl font-bold text-lg"
        >
          {order}
        </span>
      </div>
    </div>
  );
};