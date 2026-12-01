import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
const Hero = () => {
  return (
    <section className="relative w-full h-[100svh] min-h-[620px] sm:min-h-0 mx-auto overflow-hidden">
      <div
        className={`absolute inset-x-0 top-[96px] sm:top-[120px] z-10 max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-3 sm:gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div className="min-w-0 max-w-[calc(100%-32px)] sm:max-w-none">
          <h1 className="font-black text-white text-[34px] xs:text-[50px] sm:text-[60px] lg:text-[80px] leading-[1.15] sm:leading-[1.2] lg:leading-[98px] mt-2 break-words">
            Hi, I'm{" "}
            <span className="text-[#915EFF]">PriyaDarsini Dollu</span>
          </h1>
          <p className="mt-2 max-w-xl text-white-100 text-[16px] xs:text-[20px] sm:text-[26px] lg:text-[30px] font-medium leading-[1.5] lg:leading-[40px]">
            I am PriyaDarsini Dollu, a passionate software developer with{" "}
            <br className="hidden sm:block" />
            2 years of Experience in building WebApps
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 top-[260px] xs:top-[220px] sm:top-[180px] bottom-0">
        <ComputersCanvas />
      </div>
      <div className="absolute bottom-5 sm:bottom-8 z-10 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl  border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
