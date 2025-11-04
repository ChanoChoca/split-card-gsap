"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Link from "next/link";
import { useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Home() {
  useEffect(() => {
    const bg = document.querySelector(".sin-canal");

    if (!bg) return;

    const tl = gsap.timeline({ repeat: -1 });

    const jump = () => {
      tl.to(bg, {
        backgroundPositionX: `${gsap.utils.random(-20, 20)}%`,
        backgroundPositionY: `${gsap.utils.random(-20, 40)}%`,
        duration: gsap.utils.random(0.1, 0.3),
        ease: "steps(1)",
      });
    };

    for (let i = 0; i < 40; i++) jump();

    const el = document.querySelector(".explore");
    if (!el) return;

    gsap.to(el, {
      backgroundPositionX: "-100%",
      duration: 2.5,
      ease: "none",
      repeat: -1,
      startAt: { backgroundPositionX: "200%" },
    });
  }, []);

  useEffect(() => {
    const el = document.querySelector(".first-section") as HTMLElement;
    const header = document.querySelector("header") as HTMLElement;
    const headerNav = header.querySelector("nav") as HTMLElement;
    const text = document.querySelector(".highlight-text") as HTMLElement;
    if (!el || !header || !headerNav || !text) return;

    const split = new SplitText(text, { type: "chars" });

    gsap.fromTo(
      split.chars,
      {
        opacity: 0.3,
      },
      {
        opacity: 1,
        stagger: 0.02,
        scrollTrigger: {
          trigger: ".pin-section",
          start: "top top",
          end: "+=200%",
          scrub: true,
          pin: true,
          pinSpacing: true,
        },
      }
    );

    gsap.to(el, {
      opacity: 0,
      y: 40,
      scale: 0.8,
      rotateX: 8,
      transformOrigin: "center top",
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: () => "+=" + window.innerHeight,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;

          if (progress > 0.7) {
            gsap.to(headerNav, {
              width: "50%",
              blur: "8px",
              backgroundColor: "rgba(38,38,38,0.8)",
              duration: 0.5,
              ease: "power1.out",
            });
            gsap.to(header, {
              top: 50,
              duration: 0.5,
              ease: "power1.out",
            });
          } else {
            gsap.to(headerNav, {
              width: "75%",
              blur: "10px",
              backgroundColor: "rgba(0,3,3,0.3)",
              duration: 0.5,
              ease: "power1.out",
            });
            gsap.to(header, {
              top: 80,
              duration: 0.5,
              ease: "power1.out",
            });
          }
        },
      },
    });
  }, []);

  useEffect(() => {
    const cardContainer = document.querySelector(".card-container");
    const stickyHeader = document.querySelector(".cards-header h1");
    let isGapAnimationCompleted = false;
    let isFlipAnimationCompleted = false;

    function initAnimations() {
      ScrollTrigger.getAll()
        .filter(
          (t) =>
            t.trigger && (t.trigger as HTMLElement).classList.contains("cards")
        )
        .forEach((t) => t.kill());

      const mm = gsap.matchMedia();

      mm.add("(max-width: 999px)", () => {
        document
          .querySelectorAll(".card, .card-container, .cards-header h1")
          .forEach((el) => ((el as HTMLElement).style.cssText = ""));
        return {};
      });

      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: ".cards",
          start: "top top",
          end: `+=${window.innerHeight * 4}px`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            const progress = self.progress;

            if (progress >= 0.1 && progress <= 0.25) {
              const headerProgress = gsap.utils.mapRange(
                0.1,
                0.25,
                0,
                1,
                progress
              );
              const yValue = gsap.utils.mapRange(0, 1, 40, 0, headerProgress);
              const opacityValue = gsap.utils.mapRange(
                0,
                1,
                0,
                1,
                headerProgress
              );

              gsap.set(stickyHeader, {
                y: yValue,
                opacity: opacityValue,
              });
            } else if (progress < 0.1) {
              gsap.set(stickyHeader, {
                y: 40,
                opacity: 0,
              });
            } else if (progress > 0.25) {
              gsap.set(stickyHeader, {
                y: 0,
                opacity: 1,
              });
            }

            if (progress <= 0.25) {
              const widthPercentage = gsap.utils.mapRange(
                0,
                0.25,
                75,
                60,
                progress
              );
              gsap.set(cardContainer, { width: `${widthPercentage}%` });
            } else {
              gsap.set(cardContainer, { width: "60%" });
            }

            if (progress >= 0.35 && !isGapAnimationCompleted) {
              gsap.to(cardContainer, {
                gap: "60px",
                duration: 0.5,
                ease: "power3.out",
              });

              gsap.to(["#card-1", "#card-2", "#card-3"], {
                borderRadius: "20px",
                duration: 0.5,
                ease: "power3.out",
              });

              isGapAnimationCompleted = true;
            } else if (progress < 0.35 && isGapAnimationCompleted) {
              gsap.to(cardContainer, {
                gap: "0px",
                duration: 0.5,
                ease: "power3.out",
              });

              gsap.to("#card-1", {
                borderRadius: "20px 0 0 20px",
                duration: 0.5,
                ease: "power3.out",
              });

              gsap.to("#card-2", {
                borderRadius: "0px",
                duration: 0.5,
                ease: "power3.out",
              });

              gsap.to("#card-3", {
                borderRadius: "0 20px 20px 0",
                duration: 0.5,
                ease: "power3.out",
              });

              isGapAnimationCompleted = false;
            }

            if (progress >= 0.7 && !isFlipAnimationCompleted) {
              gsap.to(".card", {
                rotationY: 180,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: 0.1,
              });

              gsap.to(["#card-1", "#card-3"], {
                y: 30,
                rotationZ: (i) => [-15, 15][i],
                duration: 0.75,
                ease: "power3.inOut",
              });

              isFlipAnimationCompleted = true;
            } else if (progress < 0.7 && isFlipAnimationCompleted) {
              gsap.to(".card", {
                rotationY: 0,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: -0.1,
              });

              gsap.to(["#card-1", "#card-3"], {
                y: 0,
                rotationZ: 0,
                duration: 0.75,
                ease: "power3.inOut",
              });

              isFlipAnimationCompleted = false;
            }
          },
        });
        return () => {};
      });
    }

    initAnimations();
    let resizeTimer: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initAnimations();
      }, 250);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const [hora, setHora] = useState<string | null>(null);

  useEffect(() => {
    const actualizarHora = () => {
      const ahora = new Date();
      setHora(ahora.toLocaleTimeString("es-AR", { hour12: false }));
    };

    actualizarHora();
    const interval = setInterval(actualizarHora, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="fixed top-20 left-1/2 -translate-1/2 w-full z-10">
        <nav className="w-[75%] mx-auto bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] shadow-[inset_0px_1px_1px_1px_rgba(255,255,255,0.1)] rounded-[14px] flex justify-between items-center py-2.5 pe-2.5 ps-6 text-[#eae7e0]">
          <div>
            <Link href="/" className="text-[26px]">
              Juan
            </Link>
          </div>
          <div className="hidden sm:block">
            <div className="flex gap-10">
              <Link href="/servicios">Servicios</Link>
              <Link href="/trabajos-destacados">Trabajos destacados</Link>
              <Link href="/reviews">Reviews</Link>
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="flex">
              <Link
                href="/contactanos"
                className="bg-[#eae7e0] text-black py-2.5 px-5 rounded-lg"
              >
                Contactanos
              </Link>
            </div>
          </div>
        </nav>
      </header>
      <main>
        <div
          className="first-section flex flex-col justify-center h-dvh will-change-transform sticky top-1/2 left-1/2 -translate-y-1/2"
          style={{ perspective: "1200px" }}
        >
          <section className="relative h-[95vh] w-[90vw] mx-auto">
            <img
              src="/main.jpg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute opacity-70 inset-0 bg-[radial-gradient(55%_94%_at_48.7%_6.5%,#EAEAEB_0%,#646565_48.1595%,#101111_100%)] rounded-2xl z-2"></div>
            <div className="opacity-40 z-1 flex-none w-full h-full absolute top-0 left-0">
              <div className="w-full h-full relative overflow-hidden rounded-2xl">
                <div
                  className="sin-canal opacity-50 inset-[-200%] w-[400%] h-[400%] absolute will-change-transform"
                  style={{ backgroundImage: "url('/sin-canal.png')" }}
                ></div>
              </div>
            </div>
            <div className="absolute z-3 left-1/2 top-1/2 -translate-1/2 text-white text-center flex flex-col gap-2">
              <h1 className="tracking-[-0.05em] leading-[90%] font-normal text-[54.4px] text-white [text-shadow:0_0_10px_rgba(255,255,255,0.6),0_0_20px_rgba(255,255,255,0.3),0_0_40px_rgba(255,255,255,0.2)]">
                Imagina un espacio entre visión e impacto
              </h1>

              <p className="tracking-[-0.03em] font-normal text-[22.4px] [text-shadow:0_0_10px_rgba(255,255,255,0.6),0_0_20px_rgba(255,255,255,0.3),0_0_40px_rgba(255,255,255,0.2)]">
                Ahí es donde prosperamos.
              </p>
            </div>
            <div className="absolute z-3 left-[3%] bottom-[3%]">
              <p className="text-[#ffefedb3] leading-none tracking-normal text-sm">
                {hora}
              </p>
            </div>

            <div className="absolute z-3 right-[3%] bottom-[3%] ">
              <p className="text-[#ffefedb3] leading-none tracking-normal text-sm">
                BUE, ARG
              </p>
            </div>
            <div className="absolute z-3 left-1/2 bottom-[3%] -translate-1/2 text-center">
              <h1 className="text-[#ffefedb3] leading-none tracking-normal text-base">
                Desplácese para explorar
              </h1>
              <h1
                aria-hidden="true"
                className="explore leading-none tracking-normal text-transparent absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, transparent 41%, #fff 50%, transparent 59%, transparent 100%) 0% 0% / 200% 200% no-repeat text",
                }}
              >
                Desplácese para explorar
              </h1>
            </div>
          </section>
        </div>
        <section className="pin-section relative h-screen sm:h-screen z-1">
          <div className="relative overflow-visible flex min-h-[95vh] w-[90%] mx-auto items-center bg-black">
            <div
              className="absolute inset-0 opacity-10 z-1"
              style={{
                backgroundImage: "url('/dot.svg')",
                backgroundRepeat: "repeat",
                backgroundSize: "32px 32px",
                backgroundPosition: "center",
              }}
            ></div>
            <div className="absolute top-1/2 left-1/2 -translate-1/2 text-center w-[80%] mx-auto">
              <p className="highlight-text text-3xl lg:text-7xl tracking-[-0.04em] leading-[92%] text-white">
                Creamos identidades de marca, narrativas y experiencias
                digitales que se adaptan a tus ambiciones. Así, puedes
                concentrarte en construir lo que importa, mientras nosotros
                damos forma a cómo el mundo lo percibe.
              </p>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-1/2 flex w-[80%] gap-8">
              <div className="opacity-80 flex items-center gap-0.5 w-min h-min p-0 relative overflow-hidden">
                <div className="shrink-0 w-[29px] h-16 relative">
                  <div className="w-full h-full">
                    <svg
                      width="29"
                      height="64"
                      viewBox="0 0 29 64"
                      fill="none"
                      className="w-full h-full"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M27.3504 62.4995C17.5075 61.1365 10.3419 53.3927 7.07267 42.808C5.72965 38.4272 5.53527 33.5685 6.00356 28.4886C6.86945 19.4172 11.031 11.5406 17.1011 5.79693C17.1276 5.77038 17.1364 5.76153 17.1453 5.78808C17.163 5.81463 17.216 5.84118 17.2425 5.85888C17.2778 5.87658 17.2866 5.85888 17.2601 5.90313C10.819 11.8061 6.6839 21.1961 6.23329 30.6834C5.53527 44.2329 12.109 56.2336 21.9607 60.3666C23.613 61.0657 25.3447 61.5968 27.1472 61.8711C27.2709 62.0304 27.3416 62.2517 27.3504 62.4995Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.8139 39.8698C3.61794 40.8256 4.89911 41.7637 6.27746 41.4008C6.34815 41.507 6.71041 42.0381 6.76342 42.1177C6.82527 42.2151 6.94013 42.3124 7.02849 42.2328C7.0815 42.1974 7.12568 42.1177 7.07267 41.9938C6.86945 41.746 6.67507 41.4893 6.44534 41.2238C6.0389 39.0733 5.44692 37.6396 4.20993 36.1881C2.77856 34.5243 1.31184 33.7809 0.401773 33.4712C0.269239 33.4358 0.14554 33.4004 0.0130061 33.3561C-0.0753501 34.188 0.304581 35.4005 0.604993 36.0908C1.18814 37.5068 1.82431 38.7458 2.8139 39.8698Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M14.6536 9.57592C14.5388 9.62017 13.8673 9.79717 13.7877 9.66442C13.7612 9.62902 13.7966 9.49627 13.8584 9.48742C14.1058 9.46087 14.3797 9.44317 14.6183 9.39007C15.0512 8.02716 16.2529 7.4342 17.3573 7.2041C18.6827 6.93859 20.1406 7.3457 21.7045 7.56695C21.784 7.58465 21.8723 7.5935 21.943 7.5935C21.9165 7.6466 21.8812 7.682 21.8458 7.7351C21.192 8.62896 20.1671 9.45202 19.1686 9.85913C18.4971 10.1423 17.6931 10.3016 16.9067 10.2751C16.0762 10.2397 15.3782 10.0538 14.6536 9.57592Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M17.2425 5.85003C17.2955 5.86773 17.2955 5.85003 17.3927 5.79693C17.5782 5.61993 17.7373 5.51373 17.9228 5.34558C18.9831 5.35443 19.9904 5.03582 20.9446 4.39862C21.3687 4.11541 21.7928 3.77026 22.1462 3.35431C22.9945 2.44275 23.6748 1.10638 23.9841 -0.114929C24.0017 -0.18573 24.0106 -0.229981 24.0194 -0.300781C23.9399 -0.265381 23.8692 -0.229979 23.7897 -0.194579C22.0756 0.495728 20.4145 0.814331 19.0361 2.1507C18.0995 3.04455 17.6136 4.12426 17.808 5.16858C17.5959 5.33673 17.375 5.49603 17.1718 5.69073C17.0834 5.77038 17.1895 5.85003 17.2425 5.85003Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.0045 15.2842C10.8897 15.3462 10.2447 15.6825 10.1475 15.5674C10.1033 15.5232 10.121 15.3816 10.1828 15.355C10.4214 15.2665 10.7041 15.2046 10.9427 15.0984C11.031 14.1337 11.57 13.231 12.6391 12.6115C14.2737 11.7442 16.1292 11.8858 17.8786 11.7353C17.967 11.7265 18.0465 11.7265 18.126 11.7176C18.0995 11.7707 18.073 11.815 18.0554 11.8681C17.4722 12.877 16.5268 13.9656 15.5637 14.5851C14.9187 15.0187 14.1235 15.3462 13.3283 15.5055C12.4889 15.6736 11.7732 15.5763 11.0045 15.2842Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.4428 30.1701C2.97294 31.3648 3.92719 32.6747 5.32322 32.7632C5.36739 32.8871 5.62363 33.4623 5.65897 33.5508C5.68548 33.6747 5.77383 33.8075 5.8887 33.7544C5.94171 33.7367 5.99472 33.6659 5.98589 33.542C5.85335 33.2234 5.68548 32.9756 5.52644 32.6481C5.65013 30.4533 5.52644 28.8514 4.68705 27.046C3.7328 24.9662 2.42513 23.7715 1.62109 23.1874C1.5239 23.0989 1.40903 23.0281 1.29417 22.9573C1.10862 23.8069 1.17047 25.1255 1.28534 25.8866C1.48855 27.4266 1.81547 28.7806 2.4428 30.1701Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M4.00671 21.3554C4.23643 22.6298 4.81075 23.9131 6.08308 24.4706C6.10075 24.6034 6.24212 25.2229 6.25979 25.3202C6.25979 25.453 6.30397 25.6034 6.42767 25.5857C6.46301 25.5769 6.55137 25.5415 6.5602 25.4087C6.50719 25.0724 6.41 24.6919 6.34815 24.329C6.77226 22.7803 7.00198 21.3642 6.9313 19.8509C6.81644 17.718 6.02123 15.8683 4.76657 14.3815C4.66938 14.2753 4.59869 14.1603 4.51034 14.0629C4.15691 14.7975 3.92719 16.0542 3.86534 16.8064C3.7328 18.3287 3.74164 19.8597 4.00671 21.3554Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M7.21404 13.3107C7.1787 14.6205 7.49678 16.0896 8.5924 16.9392C8.58356 17.0719 8.55706 17.7092 8.55706 17.7977C8.53938 17.9216 8.54822 18.072 8.67192 18.0986C8.7161 18.0986 8.79562 18.0897 8.82212 17.9658C8.84863 17.6384 8.85747 17.1339 8.87514 16.771C9.81171 15.178 10.3153 13.4434 10.333 11.461C10.3684 9.16882 9.80288 7.70855 9.35226 6.78814C9.29041 6.66424 9.22856 6.54034 9.16671 6.41644C8.67192 7.01824 8.20363 8.16876 7.99157 8.87676C7.56746 10.3105 7.25822 11.8061 7.21404 13.3107Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12.0736 5.96508C11.7909 7.19525 11.8704 9.00066 12.7893 9.74407C12.754 9.90337 12.6745 10.4521 12.6656 10.576C12.6303 10.7087 12.6038 10.8326 12.7098 10.8857C12.754 10.9034 12.7893 10.9034 12.8423 10.7884C12.9042 10.4432 12.9219 10.16 12.9749 9.80602C14.2825 8.40771 15.0247 7.02709 15.44 5.14202C15.8553 3.16845 15.7934 1.60199 15.6167 0.495727C15.599 0.362976 15.5637 0.230225 15.5284 0.0886236C14.3797 1.00903 13.5669 2.2215 12.8777 3.60211C12.5066 4.35437 12.215 5.12432 12.0736 5.96508Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M8.0711 22.8157C7.96507 22.913 7.38192 23.4706 7.24055 23.3998C7.2052 23.3644 7.1787 23.1785 7.24055 23.1431C7.46144 22.9661 7.74418 22.8334 7.96507 22.6652C7.89438 21.6032 8.13294 20.5235 9.09603 19.5146C10.5804 18.072 12.5508 17.5853 14.3444 16.8418C14.4239 16.8064 14.5034 16.7622 14.6006 16.7268C14.583 16.7887 14.5741 16.8595 14.5476 16.9215C14.1942 18.1605 13.4873 19.6031 12.6303 20.5766C12.0736 21.2315 11.3226 21.8598 10.5362 22.2758C9.71452 22.7183 8.93699 22.8599 8.0711 22.8157Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M6.83411 31.4622C6.75459 31.6038 6.2863 32.3649 6.13609 32.3295C6.07424 32.3295 6.01239 32.1437 6.05657 32.0729C6.25096 31.8162 6.49835 31.6126 6.66623 31.3471C6.36582 30.3736 6.50719 28.9665 7.23171 27.6213C8.38034 25.6565 10.0591 24.7007 11.6849 23.329C11.7556 23.2582 11.8262 23.1962 11.9058 23.1166C11.9146 23.1785 11.9234 23.2493 11.9146 23.329C11.8792 24.6742 11.5258 26.3645 10.8985 27.639C10.4921 28.4974 9.89123 29.3559 9.20206 30.0727C8.48637 30.7896 7.72651 31.2055 6.83411 31.4622Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M7.64699 39.9406C7.58514 40.1087 7.26705 41.0114 7.10801 41.0468C7.055 41.038 6.94897 40.9052 6.99315 40.8079C7.12568 40.507 7.27589 40.1618 7.39959 39.8521C6.85178 39.3299 6.66623 37.8785 7.10801 36.3563C7.84137 34.1261 9.47596 32.4534 10.7925 30.6037C10.8543 30.5152 10.9162 30.4267 10.978 30.3382C10.9957 30.4002 11.0045 30.471 11.0222 30.5418C11.2519 31.8427 11.2342 33.5685 10.8808 34.9757C10.6423 35.9138 10.227 36.9493 9.68802 37.8343C9.13137 38.7724 8.4687 39.4184 7.64699 39.9406Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M5.67664 49.8615C6.67507 50.5164 8.45986 51.012 9.68801 50.2067C9.78521 50.2775 10.2977 50.5872 10.3595 50.6403C10.4479 50.7288 10.5716 50.7908 10.6511 50.6669C10.6953 50.6138 10.7218 50.5253 10.6334 50.4279C10.3772 50.2509 10.0945 50.1359 9.82055 49.9589C8.88397 48.0119 7.87671 46.6932 6.33048 45.7197C4.56335 44.5869 3.0878 44.5692 2.14239 44.5692C2.00986 44.5692 1.87732 44.578 1.74479 44.578C1.97451 46.4985 4.3513 49.0385 5.67664 49.8615Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M10.5804 48.357C10.5716 48.4809 10.5097 49.0296 10.4214 49.3659C10.3949 49.4633 10.386 49.6049 10.2535 49.5518C10.2005 49.5429 10.1475 49.4279 10.1475 49.3748C10.2093 49.0473 10.2623 48.6756 10.2888 48.3482C9.67918 47.9588 9.20205 46.6843 9.10486 45.1179C9.21089 42.7549 10.2712 40.6132 11.1194 38.383C11.1459 38.2856 11.1812 38.1794 11.2166 38.0732C11.2519 38.1263 11.2696 38.1794 11.3049 38.2325C11.8704 39.4007 12.3034 41.038 12.3387 42.516C12.374 43.4806 12.2327 44.6046 11.9499 45.6489C11.6495 46.7197 11.2077 47.5605 10.5804 48.357Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.084 57.9417C12.2327 58.1718 13.7877 58.1187 14.7597 56.8797C15.0071 56.9151 15.4047 56.977 15.6609 56.9947C15.7316 57.0036 15.7846 56.9505 15.8111 56.862C15.8288 56.8 15.8111 56.7204 15.6962 56.6584C15.4047 56.5965 15.1131 56.5965 14.8038 56.5434C13.5138 55.03 12.2945 54.1804 10.5362 53.8618C8.50404 53.4901 6.78109 54.0122 5.86219 54.3928C5.73849 54.437 5.60596 54.4901 5.49109 54.5521C5.81801 55.2866 6.77226 56.0389 7.37308 56.4017C8.52171 57.1629 9.69685 57.7116 11.084 57.9417Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M15.1926 54.7468C15.2103 54.8795 15.228 55.4105 15.228 55.7645C15.2191 55.8619 15.2456 55.9946 15.1131 56.0035C15.0512 56.0035 14.9806 55.9238 14.9806 55.8619C14.954 55.5344 14.9717 55.1804 14.9187 54.8441C14.2384 54.6317 13.3371 53.5963 12.9219 52.1714C12.4447 49.8881 12.966 47.534 13.2134 45.1179C13.2311 45.0117 13.2223 44.9055 13.2311 44.7904C13.2753 44.8347 13.3283 44.8789 13.3725 44.9232C14.203 45.8347 15.0336 47.2419 15.4312 48.6225C15.7051 49.5252 15.8464 50.6403 15.8464 51.7112C15.8288 52.8352 15.599 53.7821 15.1926 54.7468Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M21.6249 59.3931C21.6868 59.4904 21.7663 59.9329 21.8547 60.2692C21.8812 60.3489 21.9342 60.4728 21.8105 60.517C21.7486 60.5436 21.6691 60.4905 21.6514 60.4374C21.5366 60.1542 21.5366 59.8533 21.3952 59.5701C20.7325 59.7294 19.5839 58.8886 18.8329 57.7912C17.7903 55.8973 17.6754 53.6759 17.269 51.4192C17.2601 51.313 17.2248 51.2156 17.2071 51.1094C17.2601 51.1182 17.3132 51.1537 17.3662 51.1714C18.3646 51.6758 19.5044 52.5697 20.2377 53.6671C20.7414 54.3751 21.2097 55.3574 21.4747 56.3398C21.7486 57.3753 21.7575 58.3576 21.6249 59.3931Z"
                        fill="#EAE7E0"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M18.0112 63.6057C19.1863 63.4464 20.706 62.9066 21.3775 61.4021C21.6161 61.3313 22.0314 61.287 22.2788 61.2162C22.3495 61.2074 22.3848 61.1277 22.3936 61.0304C22.3936 60.9773 22.3583 60.8976 22.2346 60.8799C21.943 60.9242 21.6514 61.0126 21.3245 61.0481C19.6193 60.0391 18.2409 59.5789 16.4473 59.8356C14.3886 60.1276 12.8865 61.1631 12.0825 61.8269C11.9676 61.9242 11.8527 62.0127 11.7467 62.1101C12.2415 62.7207 13.3548 63.1278 14.0175 63.3048C15.3163 63.6677 16.5886 63.8093 18.0112 63.6057Z"
                        fill="#EAE7E0"
                      ></path>
                    </svg>
                  </div>
                </div>
                <div className="contents">
                  <div className="opacity-90 whitespace-pre-wrap break-words w-[127px] h-auto relative flex felx-col self-center">
                    <p className="leading-[120%] text-center text-[calc(1rem * 1.1)] text-[#eae7e0]">
                      Confianza de +60 organizaciones
                    </p>
                  </div>
                  <div className="shrink-0 w-[29px] h-16 relative">
                    <div className="w-full h-full">
                      <svg
                        width="30"
                        height="64"
                        viewBox="0 0 30 64"
                        fill="none"
                        className="w-full h-full"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M2.24951 62.4995C12.0924 61.1365 19.2581 53.3927 22.5273 42.808C23.8703 38.4272 24.0647 33.5685 23.5964 28.4886C22.7305 19.4172 18.5689 11.5406 12.4988 5.79693C12.4723 5.77038 12.4635 5.76153 12.4547 5.78808C12.437 5.81463 12.384 5.84118 12.3575 5.85888C12.3221 5.87658 12.3133 5.85888 12.3398 5.90313C18.781 11.8061 22.916 21.1961 23.3667 30.6834C24.0647 44.2329 17.491 56.2336 7.63924 60.3666C5.98698 61.0657 4.2552 61.5968 2.45273 61.8711C2.32903 62.0304 2.25835 62.2517 2.24951 62.4995Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M26.786 39.8698C25.982 40.8256 24.7008 41.7637 23.3225 41.4008C23.2518 41.507 22.8895 42.0381 22.8365 42.1177C22.7747 42.2151 22.6598 42.3124 22.5714 42.2328C22.5184 42.1974 22.4743 42.1177 22.5273 41.9938C22.7305 41.746 22.9249 41.4893 23.1546 41.2238C23.561 39.0733 24.153 37.6396 25.39 36.1881C26.8214 34.5243 28.2881 33.7809 29.1982 33.4712C29.3307 33.4358 29.4544 33.4004 29.5869 33.3561C29.6753 34.188 29.2954 35.4005 28.9949 36.0908C28.4118 37.5068 27.7756 38.7458 26.786 39.8698Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M14.9463 9.57592C15.0612 9.62017 15.7327 9.79717 15.8122 9.66442C15.8387 9.62902 15.8034 9.49627 15.7415 9.48742C15.4941 9.46087 15.2202 9.44317 14.9816 9.39007C14.5487 8.02716 13.3471 7.4342 12.2426 7.2041C10.9173 6.93859 9.45938 7.3457 7.89548 7.56695C7.81595 7.58465 7.7276 7.5935 7.65691 7.5935C7.68342 7.6466 7.71876 7.682 7.7541 7.7351C8.40794 8.62896 9.43287 9.45202 10.4313 9.85912C11.1028 10.1423 11.9069 10.3016 12.6932 10.2751C13.5238 10.2397 14.2218 10.0538 14.9463 9.57592Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12.3575 5.85003C12.3045 5.86773 12.3045 5.85003 12.2073 5.79693C12.0217 5.61993 11.8627 5.51373 11.6771 5.34558C10.6168 5.35443 9.60959 5.03582 8.65534 4.39862C8.23123 4.11541 7.80712 3.77026 7.45369 3.35431C6.60547 2.44275 5.92513 1.10638 5.61588 -0.114929C5.59821 -0.18573 5.58938 -0.229981 5.58054 -0.300781C5.66006 -0.265381 5.73075 -0.229979 5.81027 -0.194579C7.52438 0.495728 9.18548 0.814331 10.5638 2.15069C11.5004 3.04455 11.9864 4.12426 11.792 5.16857C12.004 5.33673 12.2249 5.49603 12.4282 5.69073C12.5165 5.77038 12.4105 5.85003 12.3575 5.85003Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M18.5954 15.2842C18.7103 15.3462 19.3553 15.6825 19.4525 15.5674C19.4967 15.5232 19.479 15.3816 19.4171 15.355C19.1786 15.2665 18.8958 15.2046 18.6573 15.0984C18.5689 14.1337 18.0299 13.231 16.9608 12.6115C15.3262 11.7442 13.4708 11.8858 11.7213 11.7353C11.6329 11.7265 11.5534 11.7265 11.4739 11.7176C11.5004 11.7707 11.5269 11.815 11.5446 11.8681C12.1277 12.877 13.0732 13.9656 14.0362 14.5851C14.6812 15.0187 15.4764 15.3462 16.2716 15.5055C17.111 15.6736 17.8267 15.5763 18.5954 15.2842Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M27.1571 30.1701C26.627 31.3648 25.6728 32.6747 24.2767 32.7632C24.2325 32.8871 23.9763 33.4623 23.941 33.5508C23.9145 33.6747 23.8261 33.8075 23.7112 33.7544C23.6582 33.7367 23.6052 33.6659 23.6141 33.542C23.7466 33.2234 23.9145 32.9756 24.0735 32.6481C23.9498 30.4533 24.0735 28.8514 24.9129 27.046C25.8671 24.9662 27.1748 23.7715 27.9788 23.1874C28.076 23.0989 28.1909 23.0281 28.3058 22.9573C28.4913 23.8069 28.4295 25.1255 28.3146 25.8866C28.1114 27.4266 27.7845 28.7806 27.1571 30.1701Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M25.5932 21.3554C25.3635 22.6298 24.7892 23.9131 23.5169 24.4706C23.4992 24.6034 23.3578 25.2229 23.3401 25.3202C23.3401 25.453 23.296 25.6034 23.1723 25.5857C23.1369 25.5769 23.0486 25.5415 23.0397 25.4087C23.0928 25.0724 23.1899 24.6919 23.2518 24.329C22.8277 22.7803 22.598 21.3642 22.6686 19.8509C22.7835 17.718 23.5787 15.8683 24.8334 14.3815C24.9306 14.2753 25.0012 14.1603 25.0896 14.0629C25.443 14.7975 25.6728 16.0542 25.7346 16.8064C25.8671 18.3287 25.8583 19.8597 25.5932 21.3554Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M22.3859 13.3107C22.4212 14.6205 22.1032 16.0896 21.0075 16.9392C21.0164 17.0719 21.0429 17.7092 21.0429 17.7977C21.0606 17.9216 21.0517 18.072 20.928 18.0986C20.8838 18.0986 20.8043 18.0897 20.7778 17.9658C20.7513 17.6384 20.7425 17.1339 20.7248 16.771C19.7882 15.178 19.2846 13.4434 19.2669 11.461C19.2316 9.16882 19.7971 7.70855 20.2477 6.78814C20.3095 6.66424 20.3714 6.54034 20.4332 6.41644C20.928 7.01824 21.3963 8.16876 21.6084 8.87676C22.0325 10.3105 22.3417 11.8061 22.3859 13.3107Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M17.5263 5.96508C17.809 7.19525 17.7295 9.00066 16.8106 9.74407C16.846 9.90337 16.9255 10.4521 16.9343 10.576C16.9697 10.7087 16.9962 10.8326 16.8901 10.8857C16.846 10.9034 16.8106 10.9034 16.7576 10.7884C16.6958 10.4432 16.6781 10.16 16.6251 9.80602C15.3174 8.40771 14.5752 7.02709 14.1599 5.14202C13.7447 3.16845 13.8065 1.60199 13.9832 0.495727C14.0009 0.362976 14.0362 0.230225 14.0716 0.0886236C15.2202 1.00903 16.0331 2.22149 16.7223 3.60211C17.0934 4.35437 17.3849 5.12432 17.5263 5.96508Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M21.5288 22.8157C21.6349 22.913 22.218 23.4706 22.3594 23.3998C22.3947 23.3644 22.4212 23.1785 22.3594 23.1431C22.1385 22.9661 21.8558 22.8334 21.6349 22.6652C21.7056 21.6032 21.467 20.5235 20.5039 19.5146C19.0195 18.072 17.0492 17.5853 15.2556 16.8418C15.176 16.8064 15.0965 16.7622 14.9993 16.7268C15.017 16.7887 15.0258 16.8595 15.0523 16.9215C15.4058 18.1605 16.1126 19.6031 16.9697 20.5766C17.5263 21.2315 18.2773 21.8598 19.0637 22.2758C19.8854 22.7183 20.663 22.8599 21.5288 22.8157Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M22.7658 31.4622C22.8454 31.6038 23.3136 32.3649 23.4638 32.3295C23.5257 32.3295 23.5875 32.1437 23.5434 32.0729C23.349 31.8162 23.1016 31.6126 22.9337 31.3471C23.2341 30.3736 23.0927 28.9665 22.3682 27.6213C21.2196 25.6565 19.5408 24.7007 17.9151 23.329C17.8444 23.2582 17.7737 23.1962 17.6942 23.1166C17.6853 23.1785 17.6765 23.2493 17.6853 23.329C17.7207 24.6742 18.0741 26.3645 18.7014 27.639C19.1079 28.4974 19.7087 29.3559 20.3979 30.0727C21.1136 30.7896 21.8734 31.2055 22.7658 31.4622Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M21.953 39.9406C22.0148 40.1087 22.3329 41.0114 22.4919 41.0468C22.5449 41.038 22.651 40.9052 22.6068 40.8079C22.4743 40.507 22.324 40.1618 22.2004 39.8521C22.7482 39.3299 22.9337 37.8785 22.4919 36.3563C21.7586 34.1261 20.124 32.4534 18.8075 30.6037C18.7456 30.5152 18.6838 30.4267 18.6219 30.3382C18.6043 30.4002 18.5954 30.471 18.5777 30.5418C18.348 31.8427 18.3657 33.5685 18.7191 34.9757C18.9577 35.9138 19.373 36.9493 19.9119 37.8343C20.4686 38.7724 21.1312 39.4184 21.953 39.9406Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M23.9233 49.8615C22.9249 50.5164 21.1401 51.012 19.9119 50.2067C19.8147 50.2775 19.3023 50.5872 19.2404 50.6403C19.1521 50.7288 19.0284 50.7908 18.9488 50.6669C18.9047 50.6138 18.8782 50.5253 18.9665 50.4279C19.2227 50.2509 19.5055 50.1359 19.7794 49.9589C20.716 48.0119 21.7232 46.6932 23.2695 45.7197C25.0366 44.5869 26.5121 44.5692 27.4575 44.5692C27.5901 44.5692 27.7226 44.578 27.8552 44.578C27.6254 46.4985 25.2486 49.0385 23.9233 49.8615Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M19.0195 48.357C19.0284 48.4809 19.0902 49.0296 19.1786 49.3659C19.2051 49.4633 19.2139 49.6049 19.3464 49.5518C19.3995 49.5429 19.4525 49.4279 19.4525 49.3748C19.3906 49.0473 19.3376 48.6756 19.3111 48.3482C19.9208 47.9588 20.3979 46.6843 20.4951 45.1179C20.389 42.7549 19.3288 40.6132 18.4806 38.383C18.454 38.2856 18.4187 38.1794 18.3834 38.0732C18.348 38.1263 18.3303 38.1794 18.295 38.2325C17.7295 39.4007 17.2966 41.038 17.2612 42.516C17.2259 43.4806 17.3673 44.6046 17.65 45.6489C17.9504 46.7197 18.3922 47.5605 19.0195 48.357Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M18.5159 57.9417C17.3673 58.1718 15.8122 58.1187 14.8403 56.8797C14.5929 56.9151 14.1953 56.977 13.939 56.9947C13.8684 57.0036 13.8153 56.9505 13.7888 56.862C13.7712 56.8 13.7888 56.7203 13.9037 56.6584C14.1953 56.5964 14.4869 56.5964 14.7961 56.5433C16.0861 55.03 17.3054 54.1804 19.0637 53.8618C21.0959 53.4901 22.8188 54.0122 23.7378 54.3928C23.8614 54.437 23.994 54.4901 24.1088 54.5521C23.7819 55.2866 22.8277 56.0389 22.2269 56.4017C21.0782 57.1629 19.9031 57.7116 18.5159 57.9417Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M14.4073 54.7468C14.3897 54.8795 14.372 55.4105 14.372 55.7645C14.3808 55.8619 14.3543 55.9946 14.4869 56.0035C14.5487 56.0035 14.6194 55.9238 14.6194 55.8619C14.6459 55.5344 14.6282 55.1804 14.6812 54.8441C15.3616 54.6317 16.2628 53.5963 16.6781 52.1714C17.1552 49.8881 16.6339 47.534 16.3865 45.1179C16.3688 45.0117 16.3777 44.9055 16.3688 44.7904C16.3247 44.8347 16.2716 44.8789 16.2275 44.9232C15.3969 45.8347 14.5664 47.2419 14.1688 48.6225C13.8949 49.5252 13.7535 50.6403 13.7535 51.7112C13.7712 52.8352 14.0009 53.7821 14.4073 54.7468Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M7.975 59.3931C7.91315 59.4904 7.83363 59.9329 7.74527 60.2692C7.71877 60.3489 7.66575 60.4728 7.78945 60.517C7.8513 60.5436 7.93082 60.4905 7.94849 60.4374C8.06335 60.1542 8.06335 59.8533 8.20472 59.5701C8.86739 59.7294 10.016 58.8886 10.7671 57.7912C11.8097 55.8973 11.9245 53.6759 12.331 51.4192C12.3398 51.313 12.3751 51.2156 12.3928 51.1094C12.3398 51.1183 12.2868 51.1537 12.2338 51.1714C11.2353 51.6758 10.0955 52.5697 9.36219 53.6671C8.85856 54.3751 8.39027 55.3574 8.1252 56.3398C7.8513 57.3753 7.84246 58.3576 7.975 59.3931Z"
                          fill="#EAE7E0"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M11.5888 63.6057C10.4136 63.4464 8.8939 62.9066 8.2224 61.4021C7.98383 61.3313 7.56856 61.287 7.32116 61.2162C7.25048 61.2073 7.21513 61.1277 7.2063 61.0304C7.2063 60.9773 7.24164 60.8976 7.36534 60.8799C7.65691 60.9242 7.94849 61.0126 8.27541 61.048C9.98069 60.0391 11.359 59.5789 13.1527 59.8356C15.2114 60.1276 16.7134 61.1631 17.5175 61.8269C17.6323 61.9242 17.7472 62.0127 17.8532 62.1101C17.3584 62.7207 16.2451 63.1278 15.5825 63.3048C14.2836 63.6677 13.0113 63.8093 11.5888 63.6057Z"
                          fill="#EAE7E0"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="contents">
                <div className="order-1 flex-1 flex-shrink-0 basis-0 w-[1px] h-[60px] relative">
                  <div className="w-full h-full opacity-100 flex flex-col flex-nowrap items-center p-0 relative overflow-hidden gap-12">
                    <div className="opacity-100 flex-none w-full max-w-[1728px] h-[59px] relative">
                      <div className="flex w-full h-full max-w-full max-h-full place-items-center mask-[linear-gradient(to_right,rgba(0,0,0,0)_0%,rgb(0,0,0)_12.5%,rgb(0,0,0)_87.5%,rgba(0,0,0,0)_100%)] overflow-hidden">
                        {/* Transform translatex aquí */}
                        <ul className="flex flex-row w-full h-full max-w-full max-h-full place-items-center relative will-change-transform">
                          <li>
                            <div
                              className="mix-blend-hard-light flex flex-row items-start w-min h-min relative overflow-visible"
                              data-framer-name="Logo Ticker Contents"
                              style={{ flexShrink: 0, opacity: 0.7 }}
                            >
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 827"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="640"
                                      height="80"
                                      sizes="143px"
                                      srcSet="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png?scale-down-to=512 512w,https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png 640w"
                                      src="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  data-framer-component-type="SVG"
                                  data-framer-name="1-01 1"
                                  data-data-parentsize="0"
                                  data-constraints="[object Object]"
                                  data-rotation="0"
                                  data-shadows=""
                                  className="flex-none w-[203px] h-16 relative"
                                  aria-hidden="true"
                                >
                                  <div
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                      aspectRatio: "inherit",
                                    }}
                                  >
                                    <svg
                                      width="209"
                                      height="66"
                                      viewBox="0 0 209 66"
                                      fill="none"
                                      id="svg293641252_38408"
                                      className="w-full h-full"
                                    >
                                      <g opacity="0.8">
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask0_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="20"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask0_2700_1408)">
                                          <path
                                            d="M33.9172 24.1309H14.9902V42.3831H33.9172V24.1309Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask1_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="31"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask1_2700_1408)">
                                          <path
                                            d="M36.9362 11.6904H6.39746V26.3088H36.9362V11.6904Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask2_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="12"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask2_2700_1408)">
                                          <path
                                            d="M7.72732 8.02869L1.68652 24.5986L16.4327 29.9745L22.4735 13.4046L7.72732 8.02869Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask3_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="12"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask3_2700_1408)">
                                          <path
                                            d="M15.9884 21.1145L9.53418 40.5732L24.0833 45.399L30.5375 25.9402L15.9884 21.1145Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M45.7428 18.0706L45.1628 21.6808H43.0322L44.5473 12.1641H51.1877L50.9273 13.9159H46.4057L46.0269 16.3188H49.9567L49.6726 18.0706H45.7428Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M54.5249 21.4908C54.3947 21.5618 54.2527 21.621 54.0988 21.6684C53.9567 21.7157 53.7792 21.7512 53.5898 21.7867C53.3886 21.8222 53.1755 21.8341 52.9388 21.8341C52.3588 21.8341 51.9563 21.6802 51.7078 21.3724C51.4592 21.0647 51.3408 20.6622 51.3408 20.1769C51.3408 20.0822 51.3408 19.9757 51.3527 19.8692C51.3527 19.7626 51.3763 19.6679 51.3882 19.5614L52.6074 11.832H54.6906L53.5069 19.372C53.4833 19.5022 53.4714 19.6324 53.4714 19.739C53.4714 20.0822 53.6253 20.248 53.9212 20.248C53.9922 20.248 54.0633 20.2479 54.1343 20.2361C54.2053 20.2361 54.2763 20.2124 54.3355 20.2006C54.4065 20.1888 54.4776 20.1651 54.5367 20.1296V21.4908H54.5249Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M55.6025 21.6805L56.7152 14.5903H58.7985L57.6858 21.6805H55.6025ZM59.2956 12.5544C59.2956 12.8977 59.1891 13.1936 58.976 13.4421C58.763 13.6907 58.4078 13.8091 57.9225 13.8091C57.5556 13.8091 57.2952 13.7262 57.1295 13.5724C56.9756 13.4066 56.8927 13.2054 56.8927 12.945C56.8927 12.6017 56.9993 12.3177 57.2123 12.0691C57.4254 11.8324 57.7805 11.7021 58.2658 11.7021C58.6327 11.7021 58.8932 11.785 59.0589 11.9389C59.2127 12.0928 59.2956 12.3058 59.2956 12.5662"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M62.1241 14.5903L62.1951 15.5727C62.2543 15.5135 62.3372 15.4189 62.4437 15.2887C62.5502 15.1584 62.7041 15.0282 62.8935 14.9099C63.0829 14.7915 63.296 14.685 63.5564 14.5903C63.8168 14.4956 64.1009 14.4482 64.4205 14.4482C64.74 14.4482 65.0241 14.5074 65.2964 14.6258C65.5686 14.7442 65.8054 14.9217 66.0066 15.1584C66.2078 15.3952 66.3735 15.6793 66.48 16.0344C66.5984 16.3895 66.6576 16.7919 66.6576 17.2535C66.6576 17.8454 66.5629 18.4135 66.3854 18.9699C66.2078 19.5262 65.9356 20.0115 65.5686 20.4376C65.2017 20.8638 64.7519 21.207 64.2192 21.4556C63.6866 21.7042 63.0474 21.8344 62.3372 21.8344C62.1596 21.8344 61.9821 21.8344 61.8282 21.8107C61.6625 21.787 61.5086 21.7752 61.3547 21.7397L61.3311 22.1066L60.9641 24.4384H58.8809L60.4433 14.6021H62.1241V14.5903ZM61.6388 20.0707C61.7335 20.0944 61.84 20.1299 61.9466 20.1535C62.0413 20.1772 62.1478 20.1891 62.2662 20.2127C62.3727 20.2364 62.4911 20.2364 62.6094 20.2364C62.9409 20.2364 63.2249 20.1654 63.4735 20.0115C63.7221 19.8576 63.9233 19.6564 64.089 19.4078C64.2547 19.1593 64.3731 18.8752 64.456 18.5556C64.5388 18.236 64.5743 17.9164 64.5743 17.585C64.5743 17.3009 64.5507 17.076 64.4915 16.8866C64.4323 16.6972 64.3731 16.5552 64.2784 16.4368C64.1956 16.3303 64.089 16.2474 63.9707 16.2001C63.8523 16.1527 63.7339 16.1291 63.6037 16.1291C63.4025 16.1291 63.2249 16.1882 63.0474 16.2948C62.8698 16.4013 62.716 16.5315 62.5858 16.6617C62.4556 16.8038 62.3372 16.9458 62.2425 17.076C62.1478 17.218 62.0886 17.3127 62.0413 17.3837L61.627 20.0707H61.6388Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M71.8432 21.6801L70.2097 18.8511H69.8309L69.3811 21.6801H67.2979L68.8603 11.8438H70.9436L70.0558 17.4307C70.1623 17.407 70.2452 17.3833 70.3162 17.3715C70.3754 17.3597 70.4464 17.336 70.5174 17.3123C70.5766 17.2531 70.6477 17.1821 70.7423 17.0756C70.837 16.9691 70.9436 16.8507 71.0619 16.7205C71.1803 16.5903 71.2987 16.4364 71.4289 16.2825C71.5591 16.1286 71.6893 15.9629 71.8313 15.8091C72.1272 15.4421 72.4587 15.0397 72.8138 14.6017H75.0746C75.0154 14.7319 74.8615 14.945 74.613 15.2527C74.3644 15.5605 74.0921 15.9038 73.7844 16.2589C73.4766 16.6258 73.1689 16.9809 72.8611 17.3242C72.5534 17.6793 72.3048 17.9515 72.1154 18.1764L74.1395 21.6919H71.8668L71.8432 21.6801Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M81.477 21.6806H79.7962L79.7251 20.6982C79.7251 20.6982 79.6068 20.8402 79.5002 20.9704C79.3937 21.1006 79.2517 21.219 79.0623 21.3492C78.8729 21.4794 78.6598 21.5859 78.3994 21.6806C78.139 21.7753 77.8549 21.8226 77.5353 21.8226C76.8607 21.8226 76.3162 21.5859 75.89 21.1124C75.4639 20.639 75.2627 19.9288 75.2627 18.9818C75.2627 18.3782 75.3574 17.81 75.5349 17.2537C75.7125 16.6973 75.9847 16.212 76.3517 15.7977C76.7186 15.3835 77.1684 15.052 77.7129 14.8035C78.2574 14.5549 78.8847 14.4365 79.6068 14.4365C79.9856 14.4365 80.3525 14.472 80.7076 14.5312C81.0627 14.5904 81.3823 14.6614 81.6545 14.7324C81.9741 14.8271 82.2819 14.9218 82.566 15.0165L81.4888 21.6806H81.477ZM80.2815 16.2002C80.1868 16.1765 80.0802 16.141 79.9737 16.1173C79.879 16.0937 79.7725 16.0818 79.6541 16.0582C79.5476 16.0345 79.4292 16.0345 79.3109 16.0345C78.9794 16.0345 78.6953 16.1055 78.4468 16.2594C78.1982 16.4133 77.997 16.6145 77.8313 16.8631C77.6656 17.1116 77.5472 17.3957 77.4643 17.7153C77.3815 18.0349 77.346 18.3545 77.346 18.6859C77.346 18.97 77.3696 19.1949 77.417 19.3843C77.4643 19.5737 77.5353 19.7157 77.63 19.8341C77.7247 19.9406 77.8194 20.0235 77.9378 20.0708C78.0562 20.1182 78.1745 20.1418 78.3047 20.1418C78.506 20.1418 78.6835 20.0826 78.8611 19.9761C79.0386 19.8696 79.1925 19.7394 79.3227 19.6092C79.4529 19.4671 79.5713 19.3251 79.666 19.1949C79.7606 19.0529 79.8198 18.9582 79.8672 18.8871L80.2815 16.2002Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M85.905 14.5903L85.9997 15.5846C86.0944 15.4662 86.2128 15.3478 86.3667 15.2176C86.5205 15.0874 86.7099 14.9691 86.923 14.8507C87.1361 14.7323 87.3846 14.6376 87.645 14.5666C87.9173 14.4956 88.2132 14.4482 88.5328 14.4482L88.1658 16.2948C88.1658 16.2948 88.1185 16.2948 88.083 16.2829C88.0593 16.2829 88.012 16.2829 87.9646 16.2829C87.9173 16.2829 87.8581 16.2829 87.7989 16.2829C87.503 16.2829 87.2307 16.3421 86.994 16.4487C86.7573 16.5552 86.5561 16.6735 86.3785 16.8038C86.1773 16.9576 86.0116 17.1233 85.8577 17.3009L85.1711 21.716H83.0879L84.2005 14.6258H85.8814L85.905 14.5903Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M92.8757 21.4677C92.7218 21.5387 92.5561 21.5979 92.3904 21.6571C92.2365 21.7044 92.059 21.7399 91.8577 21.7755C91.6565 21.811 91.4198 21.8346 91.1594 21.8346C90.5202 21.8346 90.0231 21.6926 89.6798 21.3967C89.3247 21.1008 89.159 20.6391 89.159 19.9881C89.159 19.8934 89.159 19.7869 89.1708 19.6685C89.1708 19.562 89.1945 19.4318 89.2063 19.3134L89.7035 16.2359H88.8867L89.1235 14.5906H89.9994L90.532 12.7559H92.3549L92.059 14.5906H93.8818L93.5622 16.2359H91.8341L91.3369 19.3134C91.3369 19.3134 91.3251 19.3963 91.3133 19.4436C91.3133 19.4791 91.3133 19.5265 91.3133 19.562C91.3133 19.9644 91.5618 20.1657 92.059 20.1657C92.2957 20.1657 92.5088 20.1301 92.6745 20.071C92.7692 20.0473 92.8402 20.0118 92.8994 19.9763V21.4677H92.8757Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M48.4656 30.0965C47.6962 30.0965 46.9978 30.2267 46.3705 30.4871C45.7431 30.7475 45.1986 31.1144 44.7488 31.5997C44.299 32.085 43.9439 32.6532 43.6954 33.3279C43.4468 34.0026 43.3284 34.7483 43.3284 35.565C43.3284 36.3108 43.435 36.9381 43.6362 37.4589C43.8374 37.9797 44.1215 38.4059 44.4766 38.7255C44.8317 39.045 45.246 39.2818 45.7313 39.4357C46.2166 39.5895 46.7374 39.6606 47.2937 39.6606C47.6488 39.6606 47.9684 39.6369 48.2644 39.6014C48.5484 39.5659 48.8088 39.5067 49.0219 39.4357C49.2705 39.3646 49.5072 39.2818 49.7203 39.1871L49.9097 41.803C49.6729 41.9095 49.4007 42.0042 49.0811 42.0871C48.8088 42.1581 48.4656 42.2173 48.0631 42.2765C47.6607 42.3357 47.1872 42.3712 46.6309 42.3712C44.3937 42.3712 42.7248 41.803 41.6239 40.6548C40.5231 39.5067 39.9668 37.9206 39.9668 35.8965C39.9668 34.6891 40.1562 33.5646 40.535 32.5348C40.9137 31.4932 41.4582 30.6054 42.1684 29.8361C42.8786 29.0785 43.7546 28.4748 44.7843 28.0369C45.8141 27.5989 46.9741 27.374 48.2762 27.374C48.8562 27.374 49.3652 27.4095 49.8268 27.4924C50.2884 27.5634 50.679 27.6463 50.9868 27.7291C51.3537 27.8357 51.6852 27.954 51.9692 28.0842L51.046 30.641C50.7974 30.5344 50.5607 30.4397 50.3358 30.3687C50.1109 30.2977 49.8386 30.2385 49.5072 30.1793C49.1876 30.1201 48.8325 30.0965 48.4419 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M56.668 42.3821C55.9578 42.3821 55.3068 42.2874 54.715 42.0862C54.1231 41.8849 53.626 41.589 53.1999 41.1984C52.7856 40.8078 52.4541 40.3107 52.2174 39.7188C51.9807 39.127 51.8623 38.4286 51.8623 37.6356C51.8623 36.6649 52.0043 35.7772 52.2884 34.9723C52.5725 34.1674 52.9868 33.4809 53.5076 32.9009C54.0284 32.3209 54.6558 31.8829 55.4015 31.5633C56.1472 31.2437 56.9639 31.0898 57.8754 31.0898C59.5799 31.0898 60.8346 31.5041 61.6631 32.3209C62.4799 33.1494 62.8941 34.3094 62.8941 35.8127C62.8941 36.7596 62.7521 37.6356 62.468 38.4405C62.1839 39.2454 61.7815 39.9319 61.2488 40.5237C60.7162 41.1037 60.0652 41.5654 59.2958 41.8968C58.5264 42.2282 57.6386 42.3939 56.6562 42.3939M55.0464 37.6237C55.0464 38.3221 55.1884 38.8784 55.4843 39.3045C55.7803 39.7188 56.2656 39.9319 56.9521 39.9319C57.3782 39.9319 57.757 39.8254 58.1003 39.6241C58.4435 39.4229 58.7395 39.1388 58.9762 38.7719C59.2129 38.4049 59.4023 37.9788 59.5207 37.4698C59.639 36.9727 59.7101 36.4282 59.7101 35.8364C59.7101 35.1143 59.568 34.5462 59.2721 34.1556C58.9762 33.7649 58.4672 33.5637 57.757 33.5637C57.3309 33.5637 56.9521 33.6703 56.6207 33.8715C56.2892 34.0727 56.0052 34.3568 55.7684 34.7119C55.5317 35.067 55.3541 35.4931 55.2358 36.0021C55.1174 36.4992 55.0464 37.0437 55.0464 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M68.1729 31.304L68.2913 32.8073C68.5162 32.4758 68.7885 32.1918 69.1317 31.9432C69.4158 31.7183 69.7946 31.5289 70.2444 31.3514C70.6942 31.1738 71.2268 31.0791 71.8542 31.0791C72.5999 31.0791 73.2036 31.233 73.6889 31.5526C74.1742 31.8722 74.5174 32.3101 74.7187 32.8901C74.8015 32.7954 74.9436 32.6416 75.1448 32.4522C75.346 32.2509 75.5946 32.0497 75.9142 31.8485C76.2338 31.6473 76.6125 31.4697 77.0505 31.3158C77.4884 31.162 77.9738 31.0909 78.5064 31.0909C79.4889 31.0909 80.2464 31.3632 80.7791 31.9195C81.3117 32.464 81.5721 33.2334 81.5721 34.204C81.5721 34.3579 81.5721 34.5118 81.5485 34.6538C81.5366 34.8077 81.5129 34.9616 81.4893 35.1273L80.3766 42.1583H77.1925L78.2578 35.4114C78.2697 35.3285 78.2815 35.2456 78.2934 35.1628C78.2934 35.0799 78.2934 35.0089 78.2934 34.9379C78.2934 34.4999 78.1868 34.1803 77.9738 33.9673C77.7607 33.766 77.4766 33.6595 77.1215 33.6595C76.7664 33.6595 76.4587 33.7542 76.1746 33.9318C75.8905 34.1211 75.6419 34.3224 75.4289 34.5591C75.1803 34.8195 74.9672 35.1273 74.766 35.4587L73.7125 42.1465H70.5285L71.6174 35.1865C71.6174 35.1865 71.6174 35.0799 71.6174 35.0444C71.6174 35.0089 71.6174 34.9616 71.6174 34.926C71.6174 34.4999 71.5109 34.1803 71.2978 33.9673C71.0848 33.7542 70.8007 33.6477 70.4456 33.6477C70.0905 33.6477 69.7709 33.7424 69.4868 33.9199C69.2027 34.1093 68.966 34.3105 68.7529 34.5473C68.5044 34.8077 68.2913 35.1154 68.0901 35.4469L67.0366 42.1346H63.8525L65.557 31.2922H68.1256L68.1729 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M86.9933 31.304L87.1116 32.8073C87.3365 32.4758 87.6088 32.1918 87.952 31.9432C88.2361 31.7183 88.6149 31.5289 89.0647 31.3514C89.5145 31.1738 90.0471 31.0791 90.6745 31.0791C91.4202 31.0791 92.0239 31.233 92.5092 31.5526C92.9945 31.8722 93.3378 32.3101 93.539 32.8901C93.6218 32.7954 93.7639 32.6416 93.9651 32.4522C94.1663 32.2509 94.4149 32.0497 94.7345 31.8485C95.0541 31.6473 95.4329 31.4697 95.8708 31.3158C96.3088 31.162 96.7941 31.0909 97.3267 31.0909C98.3092 31.0909 99.0667 31.3632 99.5994 31.9195C100.132 32.464 100.392 33.2334 100.392 34.204C100.392 34.3579 100.392 34.5118 100.369 34.6538C100.357 34.8077 100.333 34.9616 100.31 35.1273L99.1969 42.1583H96.0129L97.0782 35.4114C97.09 35.3285 97.1018 35.2456 97.1137 35.1628C97.1137 35.0799 97.1137 35.0089 97.1137 34.9379C97.1137 34.4999 97.0071 34.1803 96.7941 33.9673C96.581 33.766 96.2969 33.6595 95.9418 33.6595C95.5867 33.6595 95.279 33.7542 94.9949 33.9318C94.7108 34.1211 94.4622 34.3224 94.2492 34.5591C94.0006 34.8195 93.7875 35.1273 93.5863 35.4587L92.5329 42.1465H89.3488L90.4378 35.1865C90.4378 35.1865 90.4378 35.0799 90.4378 35.0444C90.4378 35.0089 90.4378 34.9616 90.4378 34.926C90.4378 34.4999 90.3312 34.1803 90.1182 33.9673C89.9051 33.7542 89.621 33.6477 89.2659 33.6477C88.9108 33.6477 88.5912 33.7424 88.3071 33.9199C88.0231 34.1093 87.7863 34.3105 87.5733 34.5473C87.3247 34.8077 87.1116 35.1154 86.9104 35.4469L85.8569 42.1346H82.6729L84.3773 31.2922H86.9459L86.9933 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M108.193 31.0792C109.46 31.0792 110.395 31.3633 111.01 31.9433C111.626 32.5233 111.934 33.2453 111.934 34.1213C111.934 34.6421 111.815 35.1274 111.579 35.5772C111.342 36.027 110.987 36.4058 110.49 36.7372C109.992 37.0686 109.365 37.329 108.608 37.5066C107.85 37.696 106.939 37.7906 105.885 37.7906H105.471C105.329 37.7906 105.187 37.7906 105.033 37.767C105.033 37.8262 105.033 37.8735 105.033 37.9209C105.033 37.9682 105.033 38.0155 105.033 38.0511C105.033 38.6902 105.21 39.1637 105.554 39.4715C105.909 39.7792 106.453 39.9213 107.211 39.9213C107.625 39.9213 108.016 39.8857 108.383 39.8147C108.75 39.7437 109.069 39.6609 109.353 39.5662C109.685 39.4596 109.981 39.3294 110.241 39.1992L110.596 41.4837C110.277 41.6494 109.933 41.8033 109.543 41.9335C109.199 42.04 108.797 42.1466 108.323 42.2294C107.862 42.3123 107.317 42.3596 106.714 42.3596C105.021 42.3596 103.79 41.9453 103.009 41.1286C102.228 40.3 101.837 39.1992 101.837 37.7906C101.837 36.8911 101.979 36.027 102.275 35.2102C102.571 34.3935 102.997 33.6833 103.541 33.0678C104.086 32.4523 104.761 31.967 105.542 31.6119C106.335 31.2449 107.211 31.0674 108.181 31.0674M105.258 35.8021C106.382 35.8021 107.282 35.6837 107.945 35.447C108.608 35.2102 108.939 34.8315 108.939 34.3107C108.939 34.0384 108.844 33.8017 108.643 33.6123C108.442 33.4229 108.146 33.3282 107.743 33.3282C107.163 33.3282 106.643 33.5413 106.181 33.9792C105.719 34.4172 105.412 35.0209 105.258 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M117.036 31.304L117.178 32.8309C117.32 32.6534 117.509 32.464 117.746 32.2628C117.983 32.0616 118.267 31.8722 118.598 31.6946C118.93 31.5171 119.297 31.3632 119.711 31.2567C120.125 31.1383 120.575 31.0791 121.072 31.0791L120.516 33.8962C120.516 33.8962 120.445 33.8962 120.397 33.8726C120.362 33.8726 120.303 33.8726 120.22 33.8726C120.149 33.8726 120.054 33.8726 119.959 33.8726C119.51 33.8726 119.095 33.9554 118.74 34.1211C118.373 34.2869 118.066 34.4644 117.805 34.6538C117.509 34.8905 117.237 35.1391 117 35.4114L115.947 42.1583H112.763L114.467 31.3158H117.036V31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M129.073 33.8136C128.907 33.7544 128.706 33.7071 128.481 33.6597C128.244 33.6124 127.996 33.5887 127.723 33.5887C127.202 33.5887 126.729 33.6834 126.303 33.861C125.877 34.0504 125.522 34.2989 125.226 34.6304C124.93 34.9618 124.705 35.3524 124.551 35.8022C124.397 36.252 124.314 36.761 124.314 37.3055C124.314 38.2406 124.539 38.9034 125.001 39.294C125.462 39.6846 126.09 39.8859 126.907 39.8859C127.179 39.8859 127.439 39.874 127.664 39.8385C127.901 39.803 128.09 39.7675 128.244 39.7202C128.422 39.661 128.587 39.6018 128.741 39.5308L128.942 41.8744C128.741 41.9691 128.493 42.052 128.22 42.123C127.984 42.194 127.7 42.2532 127.345 42.3006C126.989 42.3479 126.599 42.3716 126.137 42.3716C125.368 42.3716 124.681 42.2769 124.054 42.0875C123.427 41.8981 122.906 41.614 122.468 41.2353C122.03 40.8565 121.687 40.3593 121.45 39.7557C121.213 39.152 121.095 38.4299 121.095 37.5895C121.095 36.6544 121.237 35.7904 121.533 34.9973C121.829 34.2042 122.243 33.5177 122.799 32.9259C123.344 32.3459 124.018 31.8842 124.811 31.5528C125.605 31.2214 126.504 31.0557 127.487 31.0557C127.948 31.0557 128.362 31.0912 128.729 31.1622C129.096 31.2332 129.404 31.3042 129.665 31.3634C129.96 31.4581 130.233 31.5646 130.469 31.6712L129.605 34.0148C129.44 33.932 129.262 33.861 129.073 33.7899"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M137.441 31.0792C138.708 31.0792 139.643 31.3633 140.258 31.9433C140.874 32.5233 141.182 33.2453 141.182 34.1213C141.182 34.6421 141.063 35.1274 140.827 35.5772C140.59 36.027 140.235 36.4058 139.738 36.7372C139.24 37.0686 138.613 37.329 137.856 37.5066C137.098 37.696 136.187 37.7906 135.133 37.7906H134.719C134.577 37.7906 134.435 37.7906 134.281 37.767C134.281 37.8262 134.281 37.8735 134.281 37.9209C134.281 37.9682 134.281 38.0155 134.281 38.0511C134.281 38.6902 134.458 39.1637 134.802 39.4715C135.157 39.7792 135.701 39.9213 136.459 39.9213C136.873 39.9213 137.264 39.8857 137.631 39.8147C137.998 39.7437 138.329 39.6609 138.601 39.5662C138.933 39.4596 139.229 39.3294 139.489 39.1992L139.844 41.4837C139.525 41.6494 139.181 41.8033 138.791 41.9335C138.447 42.04 138.045 42.1466 137.571 42.2294C137.11 42.3123 136.565 42.3596 135.962 42.3596C134.269 42.3596 133.038 41.9453 132.257 41.1286C131.476 40.3 131.085 39.1992 131.085 37.7906C131.085 36.8911 131.227 36.027 131.523 35.2102C131.819 34.3935 132.245 33.6833 132.789 33.0678C133.334 32.4523 134.009 31.967 134.79 31.6119C135.583 31.2449 136.459 31.0674 137.429 31.0674M134.506 35.8021C135.63 35.8021 136.53 35.6837 137.193 35.447C137.856 35.2102 138.187 34.8315 138.187 34.3107C138.187 34.0384 138.092 33.8017 137.891 33.6123C137.69 33.4229 137.394 33.3282 136.991 33.3282C136.411 33.3282 135.891 33.5413 135.429 33.9792C134.967 34.4172 134.66 35.0209 134.506 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M155.505 30.0965C154.735 30.0965 154.037 30.2267 153.41 30.4871C152.782 30.7475 152.238 31.1144 151.788 31.5997C151.338 32.085 150.983 32.6532 150.734 33.3279C150.486 34.0026 150.367 34.7483 150.367 35.565C150.367 36.3108 150.474 36.9381 150.675 37.4589C150.876 37.9797 151.161 38.4059 151.516 38.7255C151.871 39.045 152.285 39.2818 152.77 39.4357C153.256 39.5895 153.776 39.6606 154.333 39.6606C154.688 39.6606 155.007 39.6369 155.303 39.6014C155.587 39.5659 155.848 39.5067 156.061 39.4357C156.31 39.3646 156.546 39.2818 156.759 39.1871L156.949 41.803C156.712 41.9095 156.44 42.0042 156.12 42.0871C155.848 42.1581 155.505 42.2173 155.102 42.2765C154.7 42.3357 154.226 42.3712 153.67 42.3712C151.433 42.3712 149.764 41.803 148.663 40.6548C147.562 39.5067 147.006 37.9206 147.006 35.8965C147.006 34.6891 147.195 33.5646 147.574 32.5348C147.953 31.505 148.497 30.6054 149.207 29.8361C149.918 29.0785 150.794 28.4748 151.823 28.0369C152.853 27.5989 154.013 27.374 155.315 27.374C155.895 27.374 156.404 27.4095 156.866 27.4924C157.327 27.5634 157.718 27.6463 158.026 27.7291C158.393 27.8357 158.724 27.954 159.008 28.0842L158.085 30.641C157.836 30.5344 157.6 30.4397 157.375 30.3687C157.15 30.2977 156.878 30.2385 156.546 30.1793C156.227 30.1201 155.872 30.0965 155.481 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M164.335 41.8628C164.145 41.9694 163.92 42.0641 163.672 42.1351C163.447 42.2061 163.187 42.2653 162.891 42.3126C162.583 42.36 162.263 42.3836 161.908 42.3836C161.032 42.3836 160.405 42.1469 160.026 41.6734C159.647 41.2 159.458 40.5963 159.458 39.8506C159.458 39.6967 159.458 39.5428 159.482 39.3889C159.494 39.2351 159.517 39.0812 159.541 38.9273L161.411 27.1143H164.595L162.784 38.6314C162.737 38.8326 162.725 39.022 162.725 39.1877C162.725 39.7085 162.95 39.969 163.4 39.969C163.506 39.969 163.625 39.969 163.731 39.9453C163.838 39.9334 163.944 39.9098 164.039 39.8861C164.145 39.8624 164.252 39.8269 164.347 39.7796L164.323 41.8628H164.335Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M170.798 42.3821C170.088 42.3821 169.437 42.2874 168.845 42.0862C168.253 41.8849 167.756 41.589 167.33 41.1984C166.915 40.8078 166.584 40.3107 166.347 39.7188C166.111 39.127 165.992 38.4286 165.992 37.6356C165.992 36.6649 166.134 35.7772 166.43 34.9723C166.714 34.1674 167.117 33.4809 167.649 32.9009C168.17 32.3209 168.797 31.8829 169.543 31.5633C170.289 31.2437 171.106 31.0898 172.017 31.0898C173.722 31.0898 174.976 31.5041 175.805 32.3209C176.633 33.1494 177.036 34.3094 177.036 35.8127C177.036 36.7596 176.894 37.6356 176.61 38.4405C176.326 39.2454 175.923 39.9319 175.391 40.5237C174.858 41.1037 174.207 41.5654 173.438 41.8968C172.668 42.2282 171.78 42.3939 170.798 42.3939M169.188 37.6237C169.188 38.3221 169.33 38.8784 169.626 39.3045C169.922 39.7188 170.407 39.9319 171.094 39.9319C171.52 39.9319 171.899 39.8254 172.242 39.6241C172.585 39.4229 172.881 39.1388 173.118 38.7719C173.355 38.4049 173.544 37.9788 173.662 37.4698C173.781 36.9727 173.852 36.4282 173.852 35.8364C173.852 35.1143 173.71 34.5462 173.414 34.1556C173.118 33.7649 172.609 33.5637 171.899 33.5637C171.473 33.5637 171.094 33.6703 170.762 33.8715C170.431 34.0727 170.147 34.3568 169.91 34.7119C169.673 35.067 169.496 35.4931 169.377 36.0021C169.259 36.4992 169.188 37.0437 169.188 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.811 31.3037L181.746 38.0507C181.734 38.1335 181.722 38.2164 181.71 38.2992C181.71 38.3821 181.71 38.4531 181.71 38.5241C181.71 38.9621 181.817 39.2817 182.03 39.4947C182.243 39.696 182.527 39.8025 182.882 39.8025C183.237 39.8025 183.557 39.7078 183.876 39.5302C184.196 39.3409 184.48 39.1396 184.705 38.9029C184.977 38.6425 185.238 38.3466 185.486 38.0033L186.54 31.3155H189.724L188.019 42.158H185.451L185.332 40.6547C185.048 40.9862 184.717 41.2702 184.35 41.5188C184.018 41.7437 183.616 41.9331 183.143 42.1107C182.669 42.2882 182.125 42.3829 181.509 42.3829C180.527 42.3829 179.769 42.1106 179.236 41.5543C178.704 41.0098 178.443 40.2404 178.443 39.2698C178.443 39.116 178.443 38.9739 178.467 38.82C178.479 38.6662 178.503 38.5123 178.526 38.3466L179.639 31.3155H182.823L182.811 31.3037Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M197.643 42.1462L197.537 40.6429C197.454 40.7494 197.324 40.9033 197.158 41.0927C196.98 41.2821 196.756 41.4715 196.483 41.6609C196.199 41.8503 195.868 42.016 195.477 42.158C195.087 42.3 194.649 42.3711 194.152 42.3711C193.654 42.3711 193.216 42.2764 192.802 42.0988C192.388 41.9213 192.021 41.649 191.713 41.2821C191.405 40.9152 191.157 40.4654 190.979 39.9327C190.802 39.4001 190.707 38.7727 190.707 38.0625C190.707 37.1629 190.849 36.287 191.121 35.4347C191.394 34.5943 191.808 33.8486 192.364 33.1976C192.92 32.5466 193.607 32.0258 194.436 31.647C195.264 31.2682 196.223 31.067 197.312 31.067C197.584 31.067 197.845 31.0788 198.093 31.1025C198.342 31.1262 198.578 31.1617 198.815 31.209L198.851 30.6527L199.407 27.0898H202.591L200.2 42.1343H197.632L197.643 42.1462ZM198.389 33.7776C198.235 33.7421 198.081 33.6947 197.916 33.6592C197.762 33.6356 197.608 33.6 197.43 33.5764C197.265 33.5527 197.087 33.5409 196.909 33.5409C196.401 33.5409 195.963 33.6592 195.584 33.896C195.205 34.1327 194.897 34.4405 194.649 34.8192C194.4 35.198 194.211 35.636 194.092 36.1213C193.974 36.6066 193.903 37.1037 193.903 37.6127C193.903 38.0388 193.938 38.3939 194.021 38.678C194.092 38.9621 194.199 39.187 194.341 39.3527C194.483 39.5184 194.637 39.6486 194.814 39.7078C194.992 39.7788 195.181 39.8143 195.371 39.8143C195.667 39.8143 195.963 39.7315 196.223 39.5658C196.495 39.4 196.732 39.2107 196.933 38.9976C197.134 38.7845 197.312 38.5715 197.454 38.3584C197.596 38.1454 197.703 37.9915 197.75 37.8968L198.389 33.7776Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M107.98 57.7818H106.95L109.258 51.3545H110.383L112.691 57.7818H111.661L109.838 52.5263H109.791L107.968 57.7818H107.98ZM108.158 55.2606H111.496V56.0774H108.158V55.2606Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M168.429 53.4504H167.447C167.412 53.2374 167.34 53.0598 167.234 52.8941C167.127 52.7402 167.009 52.5982 166.855 52.4916C166.701 52.3851 166.536 52.3023 166.358 52.2431C166.18 52.1839 165.979 52.1602 165.778 52.1602C165.411 52.1602 165.08 52.2549 164.784 52.4443C164.488 52.6337 164.263 52.9059 164.097 53.261C163.932 53.6161 163.849 54.0659 163.849 54.5749C163.849 55.0839 163.932 55.5337 164.097 55.9006C164.263 56.2557 164.5 56.528 164.784 56.7174C165.08 56.9067 165.411 56.9896 165.766 56.9896C165.967 56.9896 166.157 56.9659 166.346 56.9067C166.536 56.8476 166.689 56.7647 166.843 56.6582C166.997 56.5516 167.116 56.4214 167.222 56.2557C167.329 56.1019 167.4 55.9125 167.435 55.7112H168.418C168.37 56.0308 168.264 56.3149 168.11 56.5872C167.956 56.8476 167.767 57.0843 167.542 57.2737C167.305 57.4631 167.045 57.617 166.749 57.7235C166.453 57.83 166.121 57.8774 165.766 57.8774C165.21 57.8774 164.713 57.7472 164.275 57.4749C163.837 57.2027 163.494 56.8357 163.245 56.3386C162.996 55.8414 162.866 55.2614 162.866 54.5749C162.866 53.8884 162.996 53.2965 163.245 52.8112C163.494 52.3141 163.837 51.9353 164.275 51.6749C164.713 51.4145 165.21 51.2725 165.754 51.2725C166.098 51.2725 166.417 51.3198 166.713 51.4145C167.009 51.5092 167.269 51.6512 167.506 51.8406C167.743 52.03 167.944 52.2549 168.098 52.5272C168.252 52.7994 168.358 53.1072 168.418 53.4504H168.429Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M171.542 57.8777C171.092 57.8777 170.702 57.7712 170.358 57.5699C170.015 57.3687 169.755 57.0728 169.577 56.7058C169.399 56.3389 169.293 55.9009 169.293 55.4038C169.293 54.9067 169.388 54.4687 169.577 54.0899C169.766 53.7111 170.027 53.4271 170.358 53.214C170.69 53.0009 171.092 52.9062 171.542 52.9062C171.992 52.9062 172.382 53.0128 172.726 53.214C173.057 53.4152 173.329 53.7111 173.507 54.0899C173.684 54.4687 173.791 54.9067 173.791 55.4038C173.791 55.9009 173.696 56.3389 173.507 56.7058C173.317 57.0728 173.057 57.3687 172.726 57.5699C172.394 57.7712 171.992 57.8777 171.542 57.8777ZM171.542 57.0846C171.838 57.0846 172.075 57.0018 172.276 56.8479C172.477 56.694 172.607 56.4928 172.702 56.2324C172.797 55.972 172.844 55.6879 172.844 55.3801C172.844 55.0724 172.797 54.7883 172.702 54.5279C172.607 54.2675 172.465 54.0662 172.276 53.9005C172.086 53.7467 171.838 53.6638 171.542 53.6638C171.246 53.6638 170.997 53.7467 170.808 53.9005C170.619 54.0544 170.477 54.2675 170.382 54.5279C170.287 54.7883 170.24 55.0724 170.24 55.3801C170.24 55.6879 170.287 55.972 170.382 56.2324C170.477 56.4928 170.619 56.694 170.808 56.8479C170.997 57.0018 171.246 57.0846 171.542 57.0846Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M174.834 57.7831V52.9656H175.734V53.7468H175.793C175.887 53.4864 176.053 53.2733 176.29 53.1194C176.515 52.9656 176.787 52.8945 177.107 52.8945C177.426 52.8945 177.698 52.9656 177.923 53.1194C178.136 53.2733 178.302 53.4745 178.409 53.7349H178.456C178.574 53.4745 178.752 53.2733 179.001 53.1194C179.249 52.9656 179.545 52.8945 179.9 52.8945C180.338 52.8945 180.693 53.0366 180.977 53.3088C181.249 53.5811 181.392 53.9953 181.392 54.5517V57.7831H180.456V54.6345C180.456 54.3031 180.362 54.0664 180.184 53.9243C180.007 53.7823 179.794 53.6994 179.545 53.6994C179.237 53.6994 179.001 53.7941 178.835 53.9835C178.669 54.1729 178.586 54.4096 178.586 54.7056V57.7831H177.651V54.5753C177.651 54.3149 177.568 54.1019 177.403 53.948C177.237 53.7941 177.024 53.7113 176.763 53.7113C176.586 53.7113 176.42 53.7586 176.266 53.8533C176.112 53.948 175.994 54.0782 175.911 54.2439C175.816 54.4096 175.769 54.599 175.769 54.8239V57.7949H174.834V57.7831Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.646 59.594V52.9654H183.557V53.7467H183.64C183.699 53.652 183.77 53.5336 183.877 53.4034C183.983 53.2732 184.125 53.1548 184.303 53.0601C184.48 52.9654 184.729 52.9062 185.025 52.9062C185.415 52.9062 185.759 53.0009 186.066 53.2022C186.374 53.4034 186.611 53.6875 186.788 54.0544C186.966 54.4214 187.049 54.8711 187.049 55.392C187.049 55.9128 186.966 56.3626 186.788 56.7295C186.611 57.0964 186.374 57.3924 186.078 57.5818C185.77 57.783 185.427 57.8777 185.037 57.8777C184.741 57.8777 184.504 57.8303 184.314 57.7356C184.125 57.6409 183.983 57.5226 183.877 57.3924C183.77 57.2622 183.687 57.1438 183.64 57.0373H183.581V59.594H182.646ZM183.569 55.3801C183.569 55.7234 183.616 56.0193 183.711 56.2679C183.806 56.5283 183.948 56.7177 184.137 56.8716C184.326 57.0136 184.551 57.0846 184.823 57.0846C185.096 57.0846 185.332 57.0136 185.522 56.8597C185.711 56.7058 185.853 56.5046 185.948 56.2442C186.043 55.9838 186.09 55.6997 186.09 55.3801C186.09 55.0605 186.043 54.7765 185.948 54.5279C185.853 54.2793 185.711 54.0781 185.522 53.9242C185.332 53.7822 185.096 53.6993 184.812 53.6993C184.528 53.6993 184.314 53.7703 184.125 53.9124C183.936 54.0544 183.794 54.2438 183.699 54.5042C183.604 54.7528 183.557 55.0487 183.557 55.3801H183.569Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M189.499 57.8895C189.191 57.8895 188.919 57.8303 188.67 57.7238C188.421 57.6054 188.232 57.4397 188.09 57.2267C187.948 57.0136 187.877 56.7414 187.877 56.4218C187.877 56.1495 187.924 55.9246 188.031 55.7471C188.137 55.5695 188.279 55.4275 188.457 55.3328C188.634 55.2263 188.836 55.1552 189.049 55.096C189.274 55.0487 189.499 55.0014 189.723 54.9777C190.008 54.9422 190.244 54.9185 190.422 54.8948C190.599 54.8711 190.73 54.8356 190.812 54.7883C190.895 54.7409 190.931 54.6581 190.931 54.5397V54.516C190.931 54.2438 190.86 54.0307 190.694 53.8769C190.54 53.723 190.315 53.652 190.008 53.652C189.7 53.652 189.439 53.723 189.262 53.865C189.084 54.0071 188.954 54.1609 188.883 54.3267L188.007 54.1254C188.114 53.8295 188.268 53.5928 188.469 53.4152C188.67 53.2377 188.907 53.1075 189.167 53.0246C189.428 52.9418 189.712 52.9062 189.996 52.9062C190.185 52.9062 190.386 52.9299 190.611 52.9773C190.836 53.0246 191.026 53.1075 191.215 53.2258C191.404 53.3442 191.558 53.5099 191.677 53.7348C191.795 53.9597 191.854 54.2438 191.854 54.5871V57.783H190.943V57.1201H190.907C190.848 57.2385 190.753 57.3569 190.635 57.4752C190.517 57.5936 190.363 57.6883 190.173 57.7711C189.984 57.854 189.759 57.8895 189.487 57.8895H189.499ZM189.7 57.132C189.96 57.132 190.185 57.0846 190.363 56.9781C190.552 56.8716 190.694 56.7414 190.789 56.5756C190.883 56.4099 190.931 56.2324 190.931 56.043V55.4275C190.931 55.4275 190.836 55.4867 190.741 55.5222C190.647 55.5458 190.54 55.5695 190.422 55.5932C190.303 55.6169 190.185 55.6287 190.067 55.6524C189.948 55.676 189.854 55.676 189.783 55.6879C189.605 55.7116 189.439 55.7471 189.286 55.8062C189.132 55.8654 189.013 55.9365 188.93 56.043C188.836 56.1495 188.8 56.2797 188.8 56.4454C188.8 56.6822 188.883 56.8479 189.061 56.9663C189.238 57.0846 189.451 57.1438 189.712 57.1438L189.7 57.132Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M194.069 54.9186V57.7831H193.134V52.9656H194.033V53.7468H194.093C194.199 53.4864 194.377 53.2851 194.613 53.1313C194.85 52.9774 195.146 52.8945 195.513 52.8945C195.844 52.8945 196.128 52.9655 196.377 53.0958C196.626 53.226 196.815 53.439 196.945 53.7113C197.087 53.9835 197.146 54.3149 197.146 54.7174V57.7831H196.211V54.8358C196.211 54.4925 196.117 54.2084 195.939 54.019C195.762 53.8296 195.501 53.7231 195.193 53.7231C194.98 53.7231 194.779 53.7704 194.613 53.8651C194.448 53.9598 194.317 54.1019 194.211 54.2794C194.104 54.457 194.069 54.6819 194.069 54.9305V54.9186Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M198.826 59.5817C198.684 59.5817 198.554 59.5817 198.447 59.5462C198.341 59.5107 198.246 59.4988 198.187 59.4752L198.412 58.7058C198.672 58.7768 198.885 58.7768 199.063 58.7176C199.24 58.6584 199.382 58.469 199.501 58.1613L199.619 57.8417L197.855 52.9531H198.862L200.081 56.6935H200.128L201.347 52.9531H202.365L200.377 58.4217C200.282 58.6703 200.164 58.8833 200.022 59.049C199.88 59.2148 199.714 59.345 199.513 59.4397C199.311 59.5343 199.086 59.5699 198.826 59.5699V59.5817Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M140.957 54.8821C140.957 53.7813 140.484 52.7988 138.886 52.7988C138.069 52.7988 137.406 53.0356 137.051 53.2368L137.312 54.1245C137.643 53.9233 138.152 53.7576 138.649 53.7576C139.466 53.7576 139.596 54.2192 139.596 54.5152V54.5862C137.821 54.5862 136.708 55.1899 136.708 56.4445C136.708 57.2021 137.276 57.9241 138.27 57.9241C138.874 57.9241 139.383 57.6756 139.691 57.2968H139.726C139.726 57.2968 139.928 58.1372 141.04 57.8176C140.981 57.4625 140.957 57.0956 140.957 56.6339V54.8939V54.8821ZM139.632 56.0539C139.632 56.1486 139.632 56.2315 139.596 56.3143C139.49 56.6576 139.146 56.9417 138.708 56.9417C138.341 56.9417 138.046 56.7286 138.046 56.2907C138.046 55.616 138.791 55.4384 139.632 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M113.852 51.296C113.852 51.296 115.012 56.0307 115.189 56.7883C115.402 57.6879 115.793 58.0193 116.917 57.7944L117.639 54.8589C117.817 54.1368 117.947 53.616 118.065 52.8703H118.089C118.172 53.616 118.29 54.1368 118.444 54.8589C118.444 54.8589 118.74 56.1964 118.894 56.8948C119.048 57.5932 119.462 58.0311 120.563 57.7944L122.279 51.2842H120.894L120.303 54.1013C120.149 54.9181 120.007 55.5572 119.888 56.303H119.865C119.77 55.5691 119.64 54.9536 119.474 54.1487L118.858 51.2842H117.414L116.763 54.0776C116.574 54.9299 116.408 55.6164 116.29 56.3385H116.266C116.148 55.6638 116.006 54.7997 115.84 53.9711C115.84 53.9711 115.45 51.9707 115.319 51.2842"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.138 54.8821C126.138 53.7813 125.664 52.7988 124.067 52.7988C123.25 52.7988 122.587 53.0356 122.244 53.2368L122.504 54.1245C122.824 53.9233 123.344 53.7576 123.842 53.7576C124.658 53.7576 124.789 54.2192 124.789 54.5152V54.5862C123.013 54.5862 121.9 55.1899 121.9 56.4445C121.9 57.2021 122.469 57.9241 123.463 57.9241C124.078 57.9241 124.587 57.6756 124.883 57.2968H124.919C124.919 57.2968 125.12 58.1372 126.233 57.8176C126.173 57.4625 126.162 57.0956 126.162 56.6339V54.8939L126.138 54.8821ZM124.812 56.0539C124.812 56.1486 124.812 56.2315 124.777 56.3143C124.67 56.6576 124.327 56.9417 123.877 56.9417C123.51 56.9417 123.214 56.7286 123.214 56.2907C123.214 55.616 123.96 55.4384 124.8 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.859 51.2959V57.7943H128.173V56.4094V51.2959H126.859Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M145.005 51.2959V56.0898C145.005 56.7526 145.135 57.2143 145.395 57.4983C145.632 57.7469 146.011 57.9126 146.473 57.9126C146.863 57.9126 147.254 57.8416 147.431 57.7706V56.7408C147.278 56.7763 147.124 56.8 146.911 56.8C146.461 56.8 146.307 56.5159 146.307 55.9241V54.0894H147.455V52.8465H146.307V51.3077"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M141.596 52.9062V57.7948H142.957V55.2972C142.957 55.167 142.957 55.0487 142.981 54.9421C143.087 54.4095 143.478 54.0781 144.058 54.0781C144.223 54.0781 144.33 54.0899 144.448 54.1136V52.8352C144.342 52.8115 144.283 52.8115 144.152 52.8115C143.643 52.8115 143.063 53.1311 142.815 53.8413H142.779V52.9181"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M128.943 52.9055V57.794H130.269V54.9296C130.269 54.7994 130.281 54.6573 130.328 54.5389C130.435 54.243 130.707 53.9116 131.133 53.9116C131.666 53.9116 131.926 54.3614 131.926 55.0124V57.794H133.252V54.894C133.252 54.7638 133.264 54.61 133.311 54.5034C133.418 54.172 133.714 53.9116 134.116 53.9116C134.66 53.9116 134.921 54.3496 134.921 55.1189V57.794H136.247V54.9177C136.247 53.4026 135.477 52.7989 134.601 52.7989C134.223 52.7989 133.915 52.8936 133.631 53.0593C133.394 53.2014 133.193 53.4026 133.015 53.663H132.992C132.778 53.1422 132.293 52.7871 131.642 52.7871C130.814 52.7871 130.435 53.2014 130.222 53.5565H130.198V52.8936"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 52.6929C154.877 52.6929 155.102 52.5627 155.126 52.3852L155.386 49.4496C155.386 49.1537 155.043 48.917 154.617 48.917C154.191 48.917 153.848 49.1537 153.848 49.4496L154.108 52.3852C154.132 52.5627 154.357 52.6929 154.617 52.6929Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 53.6044C153.161 53.3795 153.149 53.1191 153.019 53.0126L150.604 51.3199C150.356 51.1779 149.977 51.3436 149.764 51.7224C149.551 52.0893 149.598 52.5036 149.835 52.6456L152.51 53.8885C152.676 53.9477 152.901 53.8293 153.043 53.6044"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 53.6039C156.357 53.8288 156.57 53.9471 156.748 53.888L159.423 52.6451C159.671 52.5031 159.707 52.0888 159.494 51.7218C159.281 51.3549 158.902 51.1773 158.653 51.3194L156.239 53.012C156.108 53.1304 156.096 53.379 156.227 53.6157"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 56.3496C154.877 56.3496 155.102 56.4917 155.126 56.6574L155.386 59.5929C155.386 59.8888 155.043 60.1137 154.617 60.1137C154.191 60.1137 153.848 59.877 153.848 59.5929L154.108 56.6574C154.132 56.4798 154.357 56.3496 154.617 56.3496Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 55.4383C156.357 55.2134 156.57 55.0832 156.748 55.1542L159.423 56.397C159.671 56.5391 159.707 56.9534 159.494 57.3203C159.281 57.6873 158.902 57.8648 158.653 57.7228L156.239 56.0301C156.108 55.9117 156.096 55.6632 156.227 55.4383"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 55.4391C153.161 55.664 153.149 55.9244 153.019 56.031L150.604 57.7236C150.356 57.8657 149.977 57.7 149.764 57.333C149.551 56.9661 149.598 56.5518 149.835 56.4098L152.51 55.1669C152.676 55.0959 152.901 55.2261 153.043 55.451"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M160.191 57.4636H160.227C160.227 57.4636 160.286 57.4755 160.298 57.511C160.298 57.5465 160.31 57.582 160.322 57.5938H160.404C160.404 57.5938 160.393 57.5583 160.381 57.511C160.381 57.4636 160.345 57.4399 160.322 57.4399C160.322 57.4399 160.393 57.3926 160.393 57.3571C160.393 57.3216 160.381 57.2979 160.369 57.2861C160.345 57.2742 160.31 57.2624 160.251 57.2624C160.191 57.2624 160.156 57.2624 160.12 57.2742V57.5938H160.191V57.4636ZM160.191 57.3216H160.227C160.227 57.3216 160.298 57.3334 160.298 57.3689C160.298 57.4044 160.262 57.4163 160.227 57.4163H160.191V57.3216ZM160.239 57.0967C160.049 57.0967 159.907 57.2387 159.907 57.4281C159.907 57.6175 160.061 57.7595 160.239 57.7595C160.416 57.7595 160.57 57.6175 160.57 57.4281C160.57 57.2387 160.428 57.0967 160.239 57.0967ZM160.239 57.1677C160.381 57.1677 160.487 57.2861 160.487 57.4281C160.487 57.5701 160.381 57.6885 160.239 57.6885C160.097 57.6885 159.99 57.5701 159.99 57.4281C159.99 57.2861 160.097 57.1677 160.239 57.1677Z"
                                          fill="white"
                                        ></path>
                                      </g>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 3"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="660"
                                      height="152"
                                      sizes="151px"
                                      srcSet="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png?scale-down-to=512 512w,https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png 660w"
                                      src="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 10"
                                  style={{ opacity: 0.9 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="308"
                                      height="320"
                                      src="https://framerusercontent.com/images/AxvJApQVT6VUdQhVUf61Fwv6IQ.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 833"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="608"
                                      height="192"
                                      sizes="152px"
                                      srcSet="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png?scale-down-to=512 512w,https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png 608w"
                                      src="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 865"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="612"
                                      height="160"
                                      sizes="139px"
                                      srcSet="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png?scale-down-to=512 512w,https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png 612w"
                                      src="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li
                            aria-hidden="true"
                            style={{ willChange: "transform" }}
                          >
                            <div
                              className="mix-blend-hard-light flex flex-row items-start w-min h-min relative overflow-visible"
                              data-framer-name="Logo Ticker Contents"
                              style={{ flexShrink: 0, opacity: 0.7 }}
                            >
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 827"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="640"
                                      height="80"
                                      sizes="143px"
                                      srcSet="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png?scale-down-to=512 512w,https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png 640w"
                                      src="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  data-framer-component-type="SVG"
                                  data-framer-name="1-01 1"
                                  data-data-parentsize="0"
                                  data-constraints="[object Object]"
                                  data-rotation="0"
                                  data-shadows=""
                                  className="flex-none w-[203px] h-16 relative"
                                  aria-hidden="true"
                                >
                                  <div
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                      aspectRatio: "inherit",
                                    }}
                                  >
                                    <svg
                                      width="209"
                                      height="66"
                                      viewBox="0 0 209 66"
                                      fill="none"
                                      id="svg293641252_38408"
                                      className="w-full h-full"
                                    >
                                      <g opacity="0.8">
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask0_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="20"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask0_2700_1408)">
                                          <path
                                            d="M33.9172 24.1309H14.9902V42.3831H33.9172V24.1309Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask1_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="31"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask1_2700_1408)">
                                          <path
                                            d="M36.9362 11.6904H6.39746V26.3088H36.9362V11.6904Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask2_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="12"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask2_2700_1408)">
                                          <path
                                            d="M7.72732 8.02869L1.68652 24.5986L16.4327 29.9745L22.4735 13.4046L7.72732 8.02869Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask3_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="12"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask3_2700_1408)">
                                          <path
                                            d="M15.9884 21.1145L9.53418 40.5732L24.0833 45.399L30.5375 25.9402L15.9884 21.1145Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M45.7428 18.0706L45.1628 21.6808H43.0322L44.5473 12.1641H51.1877L50.9273 13.9159H46.4057L46.0269 16.3188H49.9567L49.6726 18.0706H45.7428Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M54.5249 21.4908C54.3947 21.5618 54.2527 21.621 54.0988 21.6684C53.9567 21.7157 53.7792 21.7512 53.5898 21.7867C53.3886 21.8222 53.1755 21.8341 52.9388 21.8341C52.3588 21.8341 51.9563 21.6802 51.7078 21.3724C51.4592 21.0647 51.3408 20.6622 51.3408 20.1769C51.3408 20.0822 51.3408 19.9757 51.3527 19.8692C51.3527 19.7626 51.3763 19.6679 51.3882 19.5614L52.6074 11.832H54.6906L53.5069 19.372C53.4833 19.5022 53.4714 19.6324 53.4714 19.739C53.4714 20.0822 53.6253 20.248 53.9212 20.248C53.9922 20.248 54.0633 20.2479 54.1343 20.2361C54.2053 20.2361 54.2763 20.2124 54.3355 20.2006C54.4065 20.1888 54.4776 20.1651 54.5367 20.1296V21.4908H54.5249Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M55.6025 21.6805L56.7152 14.5903H58.7985L57.6858 21.6805H55.6025ZM59.2956 12.5544C59.2956 12.8977 59.1891 13.1936 58.976 13.4421C58.763 13.6907 58.4078 13.8091 57.9225 13.8091C57.5556 13.8091 57.2952 13.7262 57.1295 13.5724C56.9756 13.4066 56.8927 13.2054 56.8927 12.945C56.8927 12.6017 56.9993 12.3177 57.2123 12.0691C57.4254 11.8324 57.7805 11.7021 58.2658 11.7021C58.6327 11.7021 58.8932 11.785 59.0589 11.9389C59.2127 12.0928 59.2956 12.3058 59.2956 12.5662"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M62.1241 14.5903L62.1951 15.5727C62.2543 15.5135 62.3372 15.4189 62.4437 15.2887C62.5502 15.1584 62.7041 15.0282 62.8935 14.9099C63.0829 14.7915 63.296 14.685 63.5564 14.5903C63.8168 14.4956 64.1009 14.4482 64.4205 14.4482C64.74 14.4482 65.0241 14.5074 65.2964 14.6258C65.5686 14.7442 65.8054 14.9217 66.0066 15.1584C66.2078 15.3952 66.3735 15.6793 66.48 16.0344C66.5984 16.3895 66.6576 16.7919 66.6576 17.2535C66.6576 17.8454 66.5629 18.4135 66.3854 18.9699C66.2078 19.5262 65.9356 20.0115 65.5686 20.4376C65.2017 20.8638 64.7519 21.207 64.2192 21.4556C63.6866 21.7042 63.0474 21.8344 62.3372 21.8344C62.1596 21.8344 61.9821 21.8344 61.8282 21.8107C61.6625 21.787 61.5086 21.7752 61.3547 21.7397L61.3311 22.1066L60.9641 24.4384H58.8809L60.4433 14.6021H62.1241V14.5903ZM61.6388 20.0707C61.7335 20.0944 61.84 20.1299 61.9466 20.1535C62.0413 20.1772 62.1478 20.1891 62.2662 20.2127C62.3727 20.2364 62.4911 20.2364 62.6094 20.2364C62.9409 20.2364 63.2249 20.1654 63.4735 20.0115C63.7221 19.8576 63.9233 19.6564 64.089 19.4078C64.2547 19.1593 64.3731 18.8752 64.456 18.5556C64.5388 18.236 64.5743 17.9164 64.5743 17.585C64.5743 17.3009 64.5507 17.076 64.4915 16.8866C64.4323 16.6972 64.3731 16.5552 64.2784 16.4368C64.1956 16.3303 64.089 16.2474 63.9707 16.2001C63.8523 16.1527 63.7339 16.1291 63.6037 16.1291C63.4025 16.1291 63.2249 16.1882 63.0474 16.2948C62.8698 16.4013 62.716 16.5315 62.5858 16.6617C62.4556 16.8038 62.3372 16.9458 62.2425 17.076C62.1478 17.218 62.0886 17.3127 62.0413 17.3837L61.627 20.0707H61.6388Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M71.8432 21.6801L70.2097 18.8511H69.8309L69.3811 21.6801H67.2979L68.8603 11.8438H70.9436L70.0558 17.4307C70.1623 17.407 70.2452 17.3833 70.3162 17.3715C70.3754 17.3597 70.4464 17.336 70.5174 17.3123C70.5766 17.2531 70.6477 17.1821 70.7423 17.0756C70.837 16.9691 70.9436 16.8507 71.0619 16.7205C71.1803 16.5903 71.2987 16.4364 71.4289 16.2825C71.5591 16.1286 71.6893 15.9629 71.8313 15.8091C72.1272 15.4421 72.4587 15.0397 72.8138 14.6017H75.0746C75.0154 14.7319 74.8615 14.945 74.613 15.2527C74.3644 15.5605 74.0921 15.9038 73.7844 16.2589C73.4766 16.6258 73.1689 16.9809 72.8611 17.3242C72.5534 17.6793 72.3048 17.9515 72.1154 18.1764L74.1395 21.6919H71.8668L71.8432 21.6801Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M81.477 21.6806H79.7962L79.7251 20.6982C79.7251 20.6982 79.6068 20.8402 79.5002 20.9704C79.3937 21.1006 79.2517 21.219 79.0623 21.3492C78.8729 21.4794 78.6598 21.5859 78.3994 21.6806C78.139 21.7753 77.8549 21.8226 77.5353 21.8226C76.8607 21.8226 76.3162 21.5859 75.89 21.1124C75.4639 20.639 75.2627 19.9288 75.2627 18.9818C75.2627 18.3782 75.3574 17.81 75.5349 17.2537C75.7125 16.6973 75.9847 16.212 76.3517 15.7977C76.7186 15.3835 77.1684 15.052 77.7129 14.8035C78.2574 14.5549 78.8847 14.4365 79.6068 14.4365C79.9856 14.4365 80.3525 14.472 80.7076 14.5312C81.0627 14.5904 81.3823 14.6614 81.6545 14.7324C81.9741 14.8271 82.2819 14.9218 82.566 15.0165L81.4888 21.6806H81.477ZM80.2815 16.2002C80.1868 16.1765 80.0802 16.141 79.9737 16.1173C79.879 16.0937 79.7725 16.0818 79.6541 16.0582C79.5476 16.0345 79.4292 16.0345 79.3109 16.0345C78.9794 16.0345 78.6953 16.1055 78.4468 16.2594C78.1982 16.4133 77.997 16.6145 77.8313 16.8631C77.6656 17.1116 77.5472 17.3957 77.4643 17.7153C77.3815 18.0349 77.346 18.3545 77.346 18.6859C77.346 18.97 77.3696 19.1949 77.417 19.3843C77.4643 19.5737 77.5353 19.7157 77.63 19.8341C77.7247 19.9406 77.8194 20.0235 77.9378 20.0708C78.0562 20.1182 78.1745 20.1418 78.3047 20.1418C78.506 20.1418 78.6835 20.0826 78.8611 19.9761C79.0386 19.8696 79.1925 19.7394 79.3227 19.6092C79.4529 19.4671 79.5713 19.3251 79.666 19.1949C79.7606 19.0529 79.8198 18.9582 79.8672 18.8871L80.2815 16.2002Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M85.905 14.5903L85.9997 15.5846C86.0944 15.4662 86.2128 15.3478 86.3667 15.2176C86.5205 15.0874 86.7099 14.9691 86.923 14.8507C87.1361 14.7323 87.3846 14.6376 87.645 14.5666C87.9173 14.4956 88.2132 14.4482 88.5328 14.4482L88.1658 16.2948C88.1658 16.2948 88.1185 16.2948 88.083 16.2829C88.0593 16.2829 88.012 16.2829 87.9646 16.2829C87.9173 16.2829 87.8581 16.2829 87.7989 16.2829C87.503 16.2829 87.2307 16.3421 86.994 16.4487C86.7573 16.5552 86.5561 16.6735 86.3785 16.8038C86.1773 16.9576 86.0116 17.1233 85.8577 17.3009L85.1711 21.716H83.0879L84.2005 14.6258H85.8814L85.905 14.5903Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M92.8757 21.4677C92.7218 21.5387 92.5561 21.5979 92.3904 21.6571C92.2365 21.7044 92.059 21.7399 91.8577 21.7755C91.6565 21.811 91.4198 21.8346 91.1594 21.8346C90.5202 21.8346 90.0231 21.6926 89.6798 21.3967C89.3247 21.1008 89.159 20.6391 89.159 19.9881C89.159 19.8934 89.159 19.7869 89.1708 19.6685C89.1708 19.562 89.1945 19.4318 89.2063 19.3134L89.7035 16.2359H88.8867L89.1235 14.5906H89.9994L90.532 12.7559H92.3549L92.059 14.5906H93.8818L93.5622 16.2359H91.8341L91.3369 19.3134C91.3369 19.3134 91.3251 19.3963 91.3133 19.4436C91.3133 19.4791 91.3133 19.5265 91.3133 19.562C91.3133 19.9644 91.5618 20.1657 92.059 20.1657C92.2957 20.1657 92.5088 20.1301 92.6745 20.071C92.7692 20.0473 92.8402 20.0118 92.8994 19.9763V21.4677H92.8757Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M48.4656 30.0965C47.6962 30.0965 46.9978 30.2267 46.3705 30.4871C45.7431 30.7475 45.1986 31.1144 44.7488 31.5997C44.299 32.085 43.9439 32.6532 43.6954 33.3279C43.4468 34.0026 43.3284 34.7483 43.3284 35.565C43.3284 36.3108 43.435 36.9381 43.6362 37.4589C43.8374 37.9797 44.1215 38.4059 44.4766 38.7255C44.8317 39.045 45.246 39.2818 45.7313 39.4357C46.2166 39.5895 46.7374 39.6606 47.2937 39.6606C47.6488 39.6606 47.9684 39.6369 48.2644 39.6014C48.5484 39.5659 48.8088 39.5067 49.0219 39.4357C49.2705 39.3646 49.5072 39.2818 49.7203 39.1871L49.9097 41.803C49.6729 41.9095 49.4007 42.0042 49.0811 42.0871C48.8088 42.1581 48.4656 42.2173 48.0631 42.2765C47.6607 42.3357 47.1872 42.3712 46.6309 42.3712C44.3937 42.3712 42.7248 41.803 41.6239 40.6548C40.5231 39.5067 39.9668 37.9206 39.9668 35.8965C39.9668 34.6891 40.1562 33.5646 40.535 32.5348C40.9137 31.4932 41.4582 30.6054 42.1684 29.8361C42.8786 29.0785 43.7546 28.4748 44.7843 28.0369C45.8141 27.5989 46.9741 27.374 48.2762 27.374C48.8562 27.374 49.3652 27.4095 49.8268 27.4924C50.2884 27.5634 50.679 27.6463 50.9868 27.7291C51.3537 27.8357 51.6852 27.954 51.9692 28.0842L51.046 30.641C50.7974 30.5344 50.5607 30.4397 50.3358 30.3687C50.1109 30.2977 49.8386 30.2385 49.5072 30.1793C49.1876 30.1201 48.8325 30.0965 48.4419 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M56.668 42.3821C55.9578 42.3821 55.3068 42.2874 54.715 42.0862C54.1231 41.8849 53.626 41.589 53.1999 41.1984C52.7856 40.8078 52.4541 40.3107 52.2174 39.7188C51.9807 39.127 51.8623 38.4286 51.8623 37.6356C51.8623 36.6649 52.0043 35.7772 52.2884 34.9723C52.5725 34.1674 52.9868 33.4809 53.5076 32.9009C54.0284 32.3209 54.6558 31.8829 55.4015 31.5633C56.1472 31.2437 56.9639 31.0898 57.8754 31.0898C59.5799 31.0898 60.8346 31.5041 61.6631 32.3209C62.4799 33.1494 62.8941 34.3094 62.8941 35.8127C62.8941 36.7596 62.7521 37.6356 62.468 38.4405C62.1839 39.2454 61.7815 39.9319 61.2488 40.5237C60.7162 41.1037 60.0652 41.5654 59.2958 41.8968C58.5264 42.2282 57.6386 42.3939 56.6562 42.3939M55.0464 37.6237C55.0464 38.3221 55.1884 38.8784 55.4843 39.3045C55.7803 39.7188 56.2656 39.9319 56.9521 39.9319C57.3782 39.9319 57.757 39.8254 58.1003 39.6241C58.4435 39.4229 58.7395 39.1388 58.9762 38.7719C59.2129 38.4049 59.4023 37.9788 59.5207 37.4698C59.639 36.9727 59.7101 36.4282 59.7101 35.8364C59.7101 35.1143 59.568 34.5462 59.2721 34.1556C58.9762 33.7649 58.4672 33.5637 57.757 33.5637C57.3309 33.5637 56.9521 33.6703 56.6207 33.8715C56.2892 34.0727 56.0052 34.3568 55.7684 34.7119C55.5317 35.067 55.3541 35.4931 55.2358 36.0021C55.1174 36.4992 55.0464 37.0437 55.0464 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M68.1729 31.304L68.2913 32.8073C68.5162 32.4758 68.7885 32.1918 69.1317 31.9432C69.4158 31.7183 69.7946 31.5289 70.2444 31.3514C70.6942 31.1738 71.2268 31.0791 71.8542 31.0791C72.5999 31.0791 73.2036 31.233 73.6889 31.5526C74.1742 31.8722 74.5174 32.3101 74.7187 32.8901C74.8015 32.7954 74.9436 32.6416 75.1448 32.4522C75.346 32.2509 75.5946 32.0497 75.9142 31.8485C76.2338 31.6473 76.6125 31.4697 77.0505 31.3158C77.4884 31.162 77.9738 31.0909 78.5064 31.0909C79.4889 31.0909 80.2464 31.3632 80.7791 31.9195C81.3117 32.464 81.5721 33.2334 81.5721 34.204C81.5721 34.3579 81.5721 34.5118 81.5485 34.6538C81.5366 34.8077 81.5129 34.9616 81.4893 35.1273L80.3766 42.1583H77.1925L78.2578 35.4114C78.2697 35.3285 78.2815 35.2456 78.2934 35.1628C78.2934 35.0799 78.2934 35.0089 78.2934 34.9379C78.2934 34.4999 78.1868 34.1803 77.9738 33.9673C77.7607 33.766 77.4766 33.6595 77.1215 33.6595C76.7664 33.6595 76.4587 33.7542 76.1746 33.9318C75.8905 34.1211 75.6419 34.3224 75.4289 34.5591C75.1803 34.8195 74.9672 35.1273 74.766 35.4587L73.7125 42.1465H70.5285L71.6174 35.1865C71.6174 35.1865 71.6174 35.0799 71.6174 35.0444C71.6174 35.0089 71.6174 34.9616 71.6174 34.926C71.6174 34.4999 71.5109 34.1803 71.2978 33.9673C71.0848 33.7542 70.8007 33.6477 70.4456 33.6477C70.0905 33.6477 69.7709 33.7424 69.4868 33.9199C69.2027 34.1093 68.966 34.3105 68.7529 34.5473C68.5044 34.8077 68.2913 35.1154 68.0901 35.4469L67.0366 42.1346H63.8525L65.557 31.2922H68.1256L68.1729 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M86.9933 31.304L87.1116 32.8073C87.3365 32.4758 87.6088 32.1918 87.952 31.9432C88.2361 31.7183 88.6149 31.5289 89.0647 31.3514C89.5145 31.1738 90.0471 31.0791 90.6745 31.0791C91.4202 31.0791 92.0239 31.233 92.5092 31.5526C92.9945 31.8722 93.3378 32.3101 93.539 32.8901C93.6218 32.7954 93.7639 32.6416 93.9651 32.4522C94.1663 32.2509 94.4149 32.0497 94.7345 31.8485C95.0541 31.6473 95.4329 31.4697 95.8708 31.3158C96.3088 31.162 96.7941 31.0909 97.3267 31.0909C98.3092 31.0909 99.0667 31.3632 99.5994 31.9195C100.132 32.464 100.392 33.2334 100.392 34.204C100.392 34.3579 100.392 34.5118 100.369 34.6538C100.357 34.8077 100.333 34.9616 100.31 35.1273L99.1969 42.1583H96.0129L97.0782 35.4114C97.09 35.3285 97.1018 35.2456 97.1137 35.1628C97.1137 35.0799 97.1137 35.0089 97.1137 34.9379C97.1137 34.4999 97.0071 34.1803 96.7941 33.9673C96.581 33.766 96.2969 33.6595 95.9418 33.6595C95.5867 33.6595 95.279 33.7542 94.9949 33.9318C94.7108 34.1211 94.4622 34.3224 94.2492 34.5591C94.0006 34.8195 93.7875 35.1273 93.5863 35.4587L92.5329 42.1465H89.3488L90.4378 35.1865C90.4378 35.1865 90.4378 35.0799 90.4378 35.0444C90.4378 35.0089 90.4378 34.9616 90.4378 34.926C90.4378 34.4999 90.3312 34.1803 90.1182 33.9673C89.9051 33.7542 89.621 33.6477 89.2659 33.6477C88.9108 33.6477 88.5912 33.7424 88.3071 33.9199C88.0231 34.1093 87.7863 34.3105 87.5733 34.5473C87.3247 34.8077 87.1116 35.1154 86.9104 35.4469L85.8569 42.1346H82.6729L84.3773 31.2922H86.9459L86.9933 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M108.193 31.0792C109.46 31.0792 110.395 31.3633 111.01 31.9433C111.626 32.5233 111.934 33.2453 111.934 34.1213C111.934 34.6421 111.815 35.1274 111.579 35.5772C111.342 36.027 110.987 36.4058 110.49 36.7372C109.992 37.0686 109.365 37.329 108.608 37.5066C107.85 37.696 106.939 37.7906 105.885 37.7906H105.471C105.329 37.7906 105.187 37.7906 105.033 37.767C105.033 37.8262 105.033 37.8735 105.033 37.9209C105.033 37.9682 105.033 38.0155 105.033 38.0511C105.033 38.6902 105.21 39.1637 105.554 39.4715C105.909 39.7792 106.453 39.9213 107.211 39.9213C107.625 39.9213 108.016 39.8857 108.383 39.8147C108.75 39.7437 109.069 39.6609 109.353 39.5662C109.685 39.4596 109.981 39.3294 110.241 39.1992L110.596 41.4837C110.277 41.6494 109.933 41.8033 109.543 41.9335C109.199 42.04 108.797 42.1466 108.323 42.2294C107.862 42.3123 107.317 42.3596 106.714 42.3596C105.021 42.3596 103.79 41.9453 103.009 41.1286C102.228 40.3 101.837 39.1992 101.837 37.7906C101.837 36.8911 101.979 36.027 102.275 35.2102C102.571 34.3935 102.997 33.6833 103.541 33.0678C104.086 32.4523 104.761 31.967 105.542 31.6119C106.335 31.2449 107.211 31.0674 108.181 31.0674M105.258 35.8021C106.382 35.8021 107.282 35.6837 107.945 35.447C108.608 35.2102 108.939 34.8315 108.939 34.3107C108.939 34.0384 108.844 33.8017 108.643 33.6123C108.442 33.4229 108.146 33.3282 107.743 33.3282C107.163 33.3282 106.643 33.5413 106.181 33.9792C105.719 34.4172 105.412 35.0209 105.258 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M117.036 31.304L117.178 32.8309C117.32 32.6534 117.509 32.464 117.746 32.2628C117.983 32.0616 118.267 31.8722 118.598 31.6946C118.93 31.5171 119.297 31.3632 119.711 31.2567C120.125 31.1383 120.575 31.0791 121.072 31.0791L120.516 33.8962C120.516 33.8962 120.445 33.8962 120.397 33.8726C120.362 33.8726 120.303 33.8726 120.22 33.8726C120.149 33.8726 120.054 33.8726 119.959 33.8726C119.51 33.8726 119.095 33.9554 118.74 34.1211C118.373 34.2869 118.066 34.4644 117.805 34.6538C117.509 34.8905 117.237 35.1391 117 35.4114L115.947 42.1583H112.763L114.467 31.3158H117.036V31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M129.073 33.8136C128.907 33.7544 128.706 33.7071 128.481 33.6597C128.244 33.6124 127.996 33.5887 127.723 33.5887C127.202 33.5887 126.729 33.6834 126.303 33.861C125.877 34.0504 125.522 34.2989 125.226 34.6304C124.93 34.9618 124.705 35.3524 124.551 35.8022C124.397 36.252 124.314 36.761 124.314 37.3055C124.314 38.2406 124.539 38.9034 125.001 39.294C125.462 39.6846 126.09 39.8859 126.907 39.8859C127.179 39.8859 127.439 39.874 127.664 39.8385C127.901 39.803 128.09 39.7675 128.244 39.7202C128.422 39.661 128.587 39.6018 128.741 39.5308L128.942 41.8744C128.741 41.9691 128.493 42.052 128.22 42.123C127.984 42.194 127.7 42.2532 127.345 42.3006C126.989 42.3479 126.599 42.3716 126.137 42.3716C125.368 42.3716 124.681 42.2769 124.054 42.0875C123.427 41.8981 122.906 41.614 122.468 41.2353C122.03 40.8565 121.687 40.3593 121.45 39.7557C121.213 39.152 121.095 38.4299 121.095 37.5895C121.095 36.6544 121.237 35.7904 121.533 34.9973C121.829 34.2042 122.243 33.5177 122.799 32.9259C123.344 32.3459 124.018 31.8842 124.811 31.5528C125.605 31.2214 126.504 31.0557 127.487 31.0557C127.948 31.0557 128.362 31.0912 128.729 31.1622C129.096 31.2332 129.404 31.3042 129.665 31.3634C129.96 31.4581 130.233 31.5646 130.469 31.6712L129.605 34.0148C129.44 33.932 129.262 33.861 129.073 33.7899"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M137.441 31.0792C138.708 31.0792 139.643 31.3633 140.258 31.9433C140.874 32.5233 141.182 33.2453 141.182 34.1213C141.182 34.6421 141.063 35.1274 140.827 35.5772C140.59 36.027 140.235 36.4058 139.738 36.7372C139.24 37.0686 138.613 37.329 137.856 37.5066C137.098 37.696 136.187 37.7906 135.133 37.7906H134.719C134.577 37.7906 134.435 37.7906 134.281 37.767C134.281 37.8262 134.281 37.8735 134.281 37.9209C134.281 37.9682 134.281 38.0155 134.281 38.0511C134.281 38.6902 134.458 39.1637 134.802 39.4715C135.157 39.7792 135.701 39.9213 136.459 39.9213C136.873 39.9213 137.264 39.8857 137.631 39.8147C137.998 39.7437 138.329 39.6609 138.601 39.5662C138.933 39.4596 139.229 39.3294 139.489 39.1992L139.844 41.4837C139.525 41.6494 139.181 41.8033 138.791 41.9335C138.447 42.04 138.045 42.1466 137.571 42.2294C137.11 42.3123 136.565 42.3596 135.962 42.3596C134.269 42.3596 133.038 41.9453 132.257 41.1286C131.476 40.3 131.085 39.1992 131.085 37.7906C131.085 36.8911 131.227 36.027 131.523 35.2102C131.819 34.3935 132.245 33.6833 132.789 33.0678C133.334 32.4523 134.009 31.967 134.79 31.6119C135.583 31.2449 136.459 31.0674 137.429 31.0674M134.506 35.8021C135.63 35.8021 136.53 35.6837 137.193 35.447C137.856 35.2102 138.187 34.8315 138.187 34.3107C138.187 34.0384 138.092 33.8017 137.891 33.6123C137.69 33.4229 137.394 33.3282 136.991 33.3282C136.411 33.3282 135.891 33.5413 135.429 33.9792C134.967 34.4172 134.66 35.0209 134.506 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M155.505 30.0965C154.735 30.0965 154.037 30.2267 153.41 30.4871C152.782 30.7475 152.238 31.1144 151.788 31.5997C151.338 32.085 150.983 32.6532 150.734 33.3279C150.486 34.0026 150.367 34.7483 150.367 35.565C150.367 36.3108 150.474 36.9381 150.675 37.4589C150.876 37.9797 151.161 38.4059 151.516 38.7255C151.871 39.045 152.285 39.2818 152.77 39.4357C153.256 39.5895 153.776 39.6606 154.333 39.6606C154.688 39.6606 155.007 39.6369 155.303 39.6014C155.587 39.5659 155.848 39.5067 156.061 39.4357C156.31 39.3646 156.546 39.2818 156.759 39.1871L156.949 41.803C156.712 41.9095 156.44 42.0042 156.12 42.0871C155.848 42.1581 155.505 42.2173 155.102 42.2765C154.7 42.3357 154.226 42.3712 153.67 42.3712C151.433 42.3712 149.764 41.803 148.663 40.6548C147.562 39.5067 147.006 37.9206 147.006 35.8965C147.006 34.6891 147.195 33.5646 147.574 32.5348C147.953 31.505 148.497 30.6054 149.207 29.8361C149.918 29.0785 150.794 28.4748 151.823 28.0369C152.853 27.5989 154.013 27.374 155.315 27.374C155.895 27.374 156.404 27.4095 156.866 27.4924C157.327 27.5634 157.718 27.6463 158.026 27.7291C158.393 27.8357 158.724 27.954 159.008 28.0842L158.085 30.641C157.836 30.5344 157.6 30.4397 157.375 30.3687C157.15 30.2977 156.878 30.2385 156.546 30.1793C156.227 30.1201 155.872 30.0965 155.481 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M164.335 41.8628C164.145 41.9694 163.92 42.0641 163.672 42.1351C163.447 42.2061 163.187 42.2653 162.891 42.3126C162.583 42.36 162.263 42.3836 161.908 42.3836C161.032 42.3836 160.405 42.1469 160.026 41.6734C159.647 41.2 159.458 40.5963 159.458 39.8506C159.458 39.6967 159.458 39.5428 159.482 39.3889C159.494 39.2351 159.517 39.0812 159.541 38.9273L161.411 27.1143H164.595L162.784 38.6314C162.737 38.8326 162.725 39.022 162.725 39.1877C162.725 39.7085 162.95 39.969 163.4 39.969C163.506 39.969 163.625 39.969 163.731 39.9453C163.838 39.9334 163.944 39.9098 164.039 39.8861C164.145 39.8624 164.252 39.8269 164.347 39.7796L164.323 41.8628H164.335Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M170.798 42.3821C170.088 42.3821 169.437 42.2874 168.845 42.0862C168.253 41.8849 167.756 41.589 167.33 41.1984C166.915 40.8078 166.584 40.3107 166.347 39.7188C166.111 39.127 165.992 38.4286 165.992 37.6356C165.992 36.6649 166.134 35.7772 166.43 34.9723C166.714 34.1674 167.117 33.4809 167.649 32.9009C168.17 32.3209 168.797 31.8829 169.543 31.5633C170.289 31.2437 171.106 31.0898 172.017 31.0898C173.722 31.0898 174.976 31.5041 175.805 32.3209C176.633 33.1494 177.036 34.3094 177.036 35.8127C177.036 36.7596 176.894 37.6356 176.61 38.4405C176.326 39.2454 175.923 39.9319 175.391 40.5237C174.858 41.1037 174.207 41.5654 173.438 41.8968C172.668 42.2282 171.78 42.3939 170.798 42.3939M169.188 37.6237C169.188 38.3221 169.33 38.8784 169.626 39.3045C169.922 39.7188 170.407 39.9319 171.094 39.9319C171.52 39.9319 171.899 39.8254 172.242 39.6241C172.585 39.4229 172.881 39.1388 173.118 38.7719C173.355 38.4049 173.544 37.9788 173.662 37.4698C173.781 36.9727 173.852 36.4282 173.852 35.8364C173.852 35.1143 173.71 34.5462 173.414 34.1556C173.118 33.7649 172.609 33.5637 171.899 33.5637C171.473 33.5637 171.094 33.6703 170.762 33.8715C170.431 34.0727 170.147 34.3568 169.91 34.7119C169.673 35.067 169.496 35.4931 169.377 36.0021C169.259 36.4992 169.188 37.0437 169.188 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.811 31.3037L181.746 38.0507C181.734 38.1335 181.722 38.2164 181.71 38.2992C181.71 38.3821 181.71 38.4531 181.71 38.5241C181.71 38.9621 181.817 39.2817 182.03 39.4947C182.243 39.696 182.527 39.8025 182.882 39.8025C183.237 39.8025 183.557 39.7078 183.876 39.5302C184.196 39.3409 184.48 39.1396 184.705 38.9029C184.977 38.6425 185.238 38.3466 185.486 38.0033L186.54 31.3155H189.724L188.019 42.158H185.451L185.332 40.6547C185.048 40.9862 184.717 41.2702 184.35 41.5188C184.018 41.7437 183.616 41.9331 183.143 42.1107C182.669 42.2882 182.125 42.3829 181.509 42.3829C180.527 42.3829 179.769 42.1106 179.236 41.5543C178.704 41.0098 178.443 40.2404 178.443 39.2698C178.443 39.116 178.443 38.9739 178.467 38.82C178.479 38.6662 178.503 38.5123 178.526 38.3466L179.639 31.3155H182.823L182.811 31.3037Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M197.643 42.1462L197.537 40.6429C197.454 40.7494 197.324 40.9033 197.158 41.0927C196.98 41.2821 196.756 41.4715 196.483 41.6609C196.199 41.8503 195.868 42.016 195.477 42.158C195.087 42.3 194.649 42.3711 194.152 42.3711C193.654 42.3711 193.216 42.2764 192.802 42.0988C192.388 41.9213 192.021 41.649 191.713 41.2821C191.405 40.9152 191.157 40.4654 190.979 39.9327C190.802 39.4001 190.707 38.7727 190.707 38.0625C190.707 37.1629 190.849 36.287 191.121 35.4347C191.394 34.5943 191.808 33.8486 192.364 33.1976C192.92 32.5466 193.607 32.0258 194.436 31.647C195.264 31.2682 196.223 31.067 197.312 31.067C197.584 31.067 197.845 31.0788 198.093 31.1025C198.342 31.1262 198.578 31.1617 198.815 31.209L198.851 30.6527L199.407 27.0898H202.591L200.2 42.1343H197.632L197.643 42.1462ZM198.389 33.7776C198.235 33.7421 198.081 33.6947 197.916 33.6592C197.762 33.6356 197.608 33.6 197.43 33.5764C197.265 33.5527 197.087 33.5409 196.909 33.5409C196.401 33.5409 195.963 33.6592 195.584 33.896C195.205 34.1327 194.897 34.4405 194.649 34.8192C194.4 35.198 194.211 35.636 194.092 36.1213C193.974 36.6066 193.903 37.1037 193.903 37.6127C193.903 38.0388 193.938 38.3939 194.021 38.678C194.092 38.9621 194.199 39.187 194.341 39.3527C194.483 39.5184 194.637 39.6486 194.814 39.7078C194.992 39.7788 195.181 39.8143 195.371 39.8143C195.667 39.8143 195.963 39.7315 196.223 39.5658C196.495 39.4 196.732 39.2107 196.933 38.9976C197.134 38.7845 197.312 38.5715 197.454 38.3584C197.596 38.1454 197.703 37.9915 197.75 37.8968L198.389 33.7776Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M107.98 57.7818H106.95L109.258 51.3545H110.383L112.691 57.7818H111.661L109.838 52.5263H109.791L107.968 57.7818H107.98ZM108.158 55.2606H111.496V56.0774H108.158V55.2606Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M168.429 53.4504H167.447C167.412 53.2374 167.34 53.0598 167.234 52.8941C167.127 52.7402 167.009 52.5982 166.855 52.4916C166.701 52.3851 166.536 52.3023 166.358 52.2431C166.18 52.1839 165.979 52.1602 165.778 52.1602C165.411 52.1602 165.08 52.2549 164.784 52.4443C164.488 52.6337 164.263 52.9059 164.097 53.261C163.932 53.6161 163.849 54.0659 163.849 54.5749C163.849 55.0839 163.932 55.5337 164.097 55.9006C164.263 56.2557 164.5 56.528 164.784 56.7174C165.08 56.9067 165.411 56.9896 165.766 56.9896C165.967 56.9896 166.157 56.9659 166.346 56.9067C166.536 56.8476 166.689 56.7647 166.843 56.6582C166.997 56.5516 167.116 56.4214 167.222 56.2557C167.329 56.1019 167.4 55.9125 167.435 55.7112H168.418C168.37 56.0308 168.264 56.3149 168.11 56.5872C167.956 56.8476 167.767 57.0843 167.542 57.2737C167.305 57.4631 167.045 57.617 166.749 57.7235C166.453 57.83 166.121 57.8774 165.766 57.8774C165.21 57.8774 164.713 57.7472 164.275 57.4749C163.837 57.2027 163.494 56.8357 163.245 56.3386C162.996 55.8414 162.866 55.2614 162.866 54.5749C162.866 53.8884 162.996 53.2965 163.245 52.8112C163.494 52.3141 163.837 51.9353 164.275 51.6749C164.713 51.4145 165.21 51.2725 165.754 51.2725C166.098 51.2725 166.417 51.3198 166.713 51.4145C167.009 51.5092 167.269 51.6512 167.506 51.8406C167.743 52.03 167.944 52.2549 168.098 52.5272C168.252 52.7994 168.358 53.1072 168.418 53.4504H168.429Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M171.542 57.8777C171.092 57.8777 170.702 57.7712 170.358 57.5699C170.015 57.3687 169.755 57.0728 169.577 56.7058C169.399 56.3389 169.293 55.9009 169.293 55.4038C169.293 54.9067 169.388 54.4687 169.577 54.0899C169.766 53.7111 170.027 53.4271 170.358 53.214C170.69 53.0009 171.092 52.9062 171.542 52.9062C171.992 52.9062 172.382 53.0128 172.726 53.214C173.057 53.4152 173.329 53.7111 173.507 54.0899C173.684 54.4687 173.791 54.9067 173.791 55.4038C173.791 55.9009 173.696 56.3389 173.507 56.7058C173.317 57.0728 173.057 57.3687 172.726 57.5699C172.394 57.7712 171.992 57.8777 171.542 57.8777ZM171.542 57.0846C171.838 57.0846 172.075 57.0018 172.276 56.8479C172.477 56.694 172.607 56.4928 172.702 56.2324C172.797 55.972 172.844 55.6879 172.844 55.3801C172.844 55.0724 172.797 54.7883 172.702 54.5279C172.607 54.2675 172.465 54.0662 172.276 53.9005C172.086 53.7467 171.838 53.6638 171.542 53.6638C171.246 53.6638 170.997 53.7467 170.808 53.9005C170.619 54.0544 170.477 54.2675 170.382 54.5279C170.287 54.7883 170.24 55.0724 170.24 55.3801C170.24 55.6879 170.287 55.972 170.382 56.2324C170.477 56.4928 170.619 56.694 170.808 56.8479C170.997 57.0018 171.246 57.0846 171.542 57.0846Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M174.834 57.7831V52.9656H175.734V53.7468H175.793C175.887 53.4864 176.053 53.2733 176.29 53.1194C176.515 52.9656 176.787 52.8945 177.107 52.8945C177.426 52.8945 177.698 52.9656 177.923 53.1194C178.136 53.2733 178.302 53.4745 178.409 53.7349H178.456C178.574 53.4745 178.752 53.2733 179.001 53.1194C179.249 52.9656 179.545 52.8945 179.9 52.8945C180.338 52.8945 180.693 53.0366 180.977 53.3088C181.249 53.5811 181.392 53.9953 181.392 54.5517V57.7831H180.456V54.6345C180.456 54.3031 180.362 54.0664 180.184 53.9243C180.007 53.7823 179.794 53.6994 179.545 53.6994C179.237 53.6994 179.001 53.7941 178.835 53.9835C178.669 54.1729 178.586 54.4096 178.586 54.7056V57.7831H177.651V54.5753C177.651 54.3149 177.568 54.1019 177.403 53.948C177.237 53.7941 177.024 53.7113 176.763 53.7113C176.586 53.7113 176.42 53.7586 176.266 53.8533C176.112 53.948 175.994 54.0782 175.911 54.2439C175.816 54.4096 175.769 54.599 175.769 54.8239V57.7949H174.834V57.7831Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.646 59.594V52.9654H183.557V53.7467H183.64C183.699 53.652 183.77 53.5336 183.877 53.4034C183.983 53.2732 184.125 53.1548 184.303 53.0601C184.48 52.9654 184.729 52.9062 185.025 52.9062C185.415 52.9062 185.759 53.0009 186.066 53.2022C186.374 53.4034 186.611 53.6875 186.788 54.0544C186.966 54.4214 187.049 54.8711 187.049 55.392C187.049 55.9128 186.966 56.3626 186.788 56.7295C186.611 57.0964 186.374 57.3924 186.078 57.5818C185.77 57.783 185.427 57.8777 185.037 57.8777C184.741 57.8777 184.504 57.8303 184.314 57.7356C184.125 57.6409 183.983 57.5226 183.877 57.3924C183.77 57.2622 183.687 57.1438 183.64 57.0373H183.581V59.594H182.646ZM183.569 55.3801C183.569 55.7234 183.616 56.0193 183.711 56.2679C183.806 56.5283 183.948 56.7177 184.137 56.8716C184.326 57.0136 184.551 57.0846 184.823 57.0846C185.096 57.0846 185.332 57.0136 185.522 56.8597C185.711 56.7058 185.853 56.5046 185.948 56.2442C186.043 55.9838 186.09 55.6997 186.09 55.3801C186.09 55.0605 186.043 54.7765 185.948 54.5279C185.853 54.2793 185.711 54.0781 185.522 53.9242C185.332 53.7822 185.096 53.6993 184.812 53.6993C184.528 53.6993 184.314 53.7703 184.125 53.9124C183.936 54.0544 183.794 54.2438 183.699 54.5042C183.604 54.7528 183.557 55.0487 183.557 55.3801H183.569Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M189.499 57.8895C189.191 57.8895 188.919 57.8303 188.67 57.7238C188.421 57.6054 188.232 57.4397 188.09 57.2267C187.948 57.0136 187.877 56.7414 187.877 56.4218C187.877 56.1495 187.924 55.9246 188.031 55.7471C188.137 55.5695 188.279 55.4275 188.457 55.3328C188.634 55.2263 188.836 55.1552 189.049 55.096C189.274 55.0487 189.499 55.0014 189.723 54.9777C190.008 54.9422 190.244 54.9185 190.422 54.8948C190.599 54.8711 190.73 54.8356 190.812 54.7883C190.895 54.7409 190.931 54.6581 190.931 54.5397V54.516C190.931 54.2438 190.86 54.0307 190.694 53.8769C190.54 53.723 190.315 53.652 190.008 53.652C189.7 53.652 189.439 53.723 189.262 53.865C189.084 54.0071 188.954 54.1609 188.883 54.3267L188.007 54.1254C188.114 53.8295 188.268 53.5928 188.469 53.4152C188.67 53.2377 188.907 53.1075 189.167 53.0246C189.428 52.9418 189.712 52.9062 189.996 52.9062C190.185 52.9062 190.386 52.9299 190.611 52.9773C190.836 53.0246 191.026 53.1075 191.215 53.2258C191.404 53.3442 191.558 53.5099 191.677 53.7348C191.795 53.9597 191.854 54.2438 191.854 54.5871V57.783H190.943V57.1201H190.907C190.848 57.2385 190.753 57.3569 190.635 57.4752C190.517 57.5936 190.363 57.6883 190.173 57.7711C189.984 57.854 189.759 57.8895 189.487 57.8895H189.499ZM189.7 57.132C189.96 57.132 190.185 57.0846 190.363 56.9781C190.552 56.8716 190.694 56.7414 190.789 56.5756C190.883 56.4099 190.931 56.2324 190.931 56.043V55.4275C190.931 55.4275 190.836 55.4867 190.741 55.5222C190.647 55.5458 190.54 55.5695 190.422 55.5932C190.303 55.6169 190.185 55.6287 190.067 55.6524C189.948 55.676 189.854 55.676 189.783 55.6879C189.605 55.7116 189.439 55.7471 189.286 55.8062C189.132 55.8654 189.013 55.9365 188.93 56.043C188.836 56.1495 188.8 56.2797 188.8 56.4454C188.8 56.6822 188.883 56.8479 189.061 56.9663C189.238 57.0846 189.451 57.1438 189.712 57.1438L189.7 57.132Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M194.069 54.9186V57.7831H193.134V52.9656H194.033V53.7468H194.093C194.199 53.4864 194.377 53.2851 194.613 53.1313C194.85 52.9774 195.146 52.8945 195.513 52.8945C195.844 52.8945 196.128 52.9655 196.377 53.0958C196.626 53.226 196.815 53.439 196.945 53.7113C197.087 53.9835 197.146 54.3149 197.146 54.7174V57.7831H196.211V54.8358C196.211 54.4925 196.117 54.2084 195.939 54.019C195.762 53.8296 195.501 53.7231 195.193 53.7231C194.98 53.7231 194.779 53.7704 194.613 53.8651C194.448 53.9598 194.317 54.1019 194.211 54.2794C194.104 54.457 194.069 54.6819 194.069 54.9305V54.9186Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M198.826 59.5817C198.684 59.5817 198.554 59.5817 198.447 59.5462C198.341 59.5107 198.246 59.4988 198.187 59.4752L198.412 58.7058C198.672 58.7768 198.885 58.7768 199.063 58.7176C199.24 58.6584 199.382 58.469 199.501 58.1613L199.619 57.8417L197.855 52.9531H198.862L200.081 56.6935H200.128L201.347 52.9531H202.365L200.377 58.4217C200.282 58.6703 200.164 58.8833 200.022 59.049C199.88 59.2148 199.714 59.345 199.513 59.4397C199.311 59.5343 199.086 59.5699 198.826 59.5699V59.5817Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M140.957 54.8821C140.957 53.7813 140.484 52.7988 138.886 52.7988C138.069 52.7988 137.406 53.0356 137.051 53.2368L137.312 54.1245C137.643 53.9233 138.152 53.7576 138.649 53.7576C139.466 53.7576 139.596 54.2192 139.596 54.5152V54.5862C137.821 54.5862 136.708 55.1899 136.708 56.4445C136.708 57.2021 137.276 57.9241 138.27 57.9241C138.874 57.9241 139.383 57.6756 139.691 57.2968H139.726C139.726 57.2968 139.928 58.1372 141.04 57.8176C140.981 57.4625 140.957 57.0956 140.957 56.6339V54.8939V54.8821ZM139.632 56.0539C139.632 56.1486 139.632 56.2315 139.596 56.3143C139.49 56.6576 139.146 56.9417 138.708 56.9417C138.341 56.9417 138.046 56.7286 138.046 56.2907C138.046 55.616 138.791 55.4384 139.632 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M113.852 51.296C113.852 51.296 115.012 56.0307 115.189 56.7883C115.402 57.6879 115.793 58.0193 116.917 57.7944L117.639 54.8589C117.817 54.1368 117.947 53.616 118.065 52.8703H118.089C118.172 53.616 118.29 54.1368 118.444 54.8589C118.444 54.8589 118.74 56.1964 118.894 56.8948C119.048 57.5932 119.462 58.0311 120.563 57.7944L122.279 51.2842H120.894L120.303 54.1013C120.149 54.9181 120.007 55.5572 119.888 56.303H119.865C119.77 55.5691 119.64 54.9536 119.474 54.1487L118.858 51.2842H117.414L116.763 54.0776C116.574 54.9299 116.408 55.6164 116.29 56.3385H116.266C116.148 55.6638 116.006 54.7997 115.84 53.9711C115.84 53.9711 115.45 51.9707 115.319 51.2842"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.138 54.8821C126.138 53.7813 125.664 52.7988 124.067 52.7988C123.25 52.7988 122.587 53.0356 122.244 53.2368L122.504 54.1245C122.824 53.9233 123.344 53.7576 123.842 53.7576C124.658 53.7576 124.789 54.2192 124.789 54.5152V54.5862C123.013 54.5862 121.9 55.1899 121.9 56.4445C121.9 57.2021 122.469 57.9241 123.463 57.9241C124.078 57.9241 124.587 57.6756 124.883 57.2968H124.919C124.919 57.2968 125.12 58.1372 126.233 57.8176C126.173 57.4625 126.162 57.0956 126.162 56.6339V54.8939L126.138 54.8821ZM124.812 56.0539C124.812 56.1486 124.812 56.2315 124.777 56.3143C124.67 56.6576 124.327 56.9417 123.877 56.9417C123.51 56.9417 123.214 56.7286 123.214 56.2907C123.214 55.616 123.96 55.4384 124.8 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.859 51.2959V57.7943H128.173V56.4094V51.2959H126.859Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M145.005 51.2959V56.0898C145.005 56.7526 145.135 57.2143 145.395 57.4983C145.632 57.7469 146.011 57.9126 146.473 57.9126C146.863 57.9126 147.254 57.8416 147.431 57.7706V56.7408C147.278 56.7763 147.124 56.8 146.911 56.8C146.461 56.8 146.307 56.5159 146.307 55.9241V54.0894H147.455V52.8465H146.307V51.3077"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M141.596 52.9062V57.7948H142.957V55.2972C142.957 55.167 142.957 55.0487 142.981 54.9421C143.087 54.4095 143.478 54.0781 144.058 54.0781C144.223 54.0781 144.33 54.0899 144.448 54.1136V52.8352C144.342 52.8115 144.283 52.8115 144.152 52.8115C143.643 52.8115 143.063 53.1311 142.815 53.8413H142.779V52.9181"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M128.943 52.9055V57.794H130.269V54.9296C130.269 54.7994 130.281 54.6573 130.328 54.5389C130.435 54.243 130.707 53.9116 131.133 53.9116C131.666 53.9116 131.926 54.3614 131.926 55.0124V57.794H133.252V54.894C133.252 54.7638 133.264 54.61 133.311 54.5034C133.418 54.172 133.714 53.9116 134.116 53.9116C134.66 53.9116 134.921 54.3496 134.921 55.1189V57.794H136.247V54.9177C136.247 53.4026 135.477 52.7989 134.601 52.7989C134.223 52.7989 133.915 52.8936 133.631 53.0593C133.394 53.2014 133.193 53.4026 133.015 53.663H132.992C132.778 53.1422 132.293 52.7871 131.642 52.7871C130.814 52.7871 130.435 53.2014 130.222 53.5565H130.198V52.8936"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 52.6929C154.877 52.6929 155.102 52.5627 155.126 52.3852L155.386 49.4496C155.386 49.1537 155.043 48.917 154.617 48.917C154.191 48.917 153.848 49.1537 153.848 49.4496L154.108 52.3852C154.132 52.5627 154.357 52.6929 154.617 52.6929Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 53.6044C153.161 53.3795 153.149 53.1191 153.019 53.0126L150.604 51.3199C150.356 51.1779 149.977 51.3436 149.764 51.7224C149.551 52.0893 149.598 52.5036 149.835 52.6456L152.51 53.8885C152.676 53.9477 152.901 53.8293 153.043 53.6044"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 53.6039C156.357 53.8288 156.57 53.9471 156.748 53.888L159.423 52.6451C159.671 52.5031 159.707 52.0888 159.494 51.7218C159.281 51.3549 158.902 51.1773 158.653 51.3194L156.239 53.012C156.108 53.1304 156.096 53.379 156.227 53.6157"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 56.3496C154.877 56.3496 155.102 56.4917 155.126 56.6574L155.386 59.5929C155.386 59.8888 155.043 60.1137 154.617 60.1137C154.191 60.1137 153.848 59.877 153.848 59.5929L154.108 56.6574C154.132 56.4798 154.357 56.3496 154.617 56.3496Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 55.4383C156.357 55.2134 156.57 55.0832 156.748 55.1542L159.423 56.397C159.671 56.5391 159.707 56.9534 159.494 57.3203C159.281 57.6873 158.902 57.8648 158.653 57.7228L156.239 56.0301C156.108 55.9117 156.096 55.6632 156.227 55.4383"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 55.4391C153.161 55.664 153.149 55.9244 153.019 56.031L150.604 57.7236C150.356 57.8657 149.977 57.7 149.764 57.333C149.551 56.9661 149.598 56.5518 149.835 56.4098L152.51 55.1669C152.676 55.0959 152.901 55.2261 153.043 55.451"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M160.191 57.4636H160.227C160.227 57.4636 160.286 57.4755 160.298 57.511C160.298 57.5465 160.31 57.582 160.322 57.5938H160.404C160.404 57.5938 160.393 57.5583 160.381 57.511C160.381 57.4636 160.345 57.4399 160.322 57.4399C160.322 57.4399 160.393 57.3926 160.393 57.3571C160.393 57.3216 160.381 57.2979 160.369 57.2861C160.345 57.2742 160.31 57.2624 160.251 57.2624C160.191 57.2624 160.156 57.2624 160.12 57.2742V57.5938H160.191V57.4636ZM160.191 57.3216H160.227C160.227 57.3216 160.298 57.3334 160.298 57.3689C160.298 57.4044 160.262 57.4163 160.227 57.4163H160.191V57.3216ZM160.239 57.0967C160.049 57.0967 159.907 57.2387 159.907 57.4281C159.907 57.6175 160.061 57.7595 160.239 57.7595C160.416 57.7595 160.57 57.6175 160.57 57.4281C160.57 57.2387 160.428 57.0967 160.239 57.0967ZM160.239 57.1677C160.381 57.1677 160.487 57.2861 160.487 57.4281C160.487 57.5701 160.381 57.6885 160.239 57.6885C160.097 57.6885 159.99 57.5701 159.99 57.4281C159.99 57.2861 160.097 57.1677 160.239 57.1677Z"
                                          fill="white"
                                        ></path>
                                      </g>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 3"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="660"
                                      height="152"
                                      sizes="151px"
                                      srcSet="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png?scale-down-to=512 512w,https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png 660w"
                                      src="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 10"
                                  style={{ opacity: 0.9 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="308"
                                      height="320"
                                      src="https://framerusercontent.com/images/AxvJApQVT6VUdQhVUf61Fwv6IQ.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 833"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="608"
                                      height="192"
                                      sizes="152px"
                                      srcSet="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png?scale-down-to=512 512w,https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png 608w"
                                      src="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 865"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="612"
                                      height="160"
                                      sizes="139px"
                                      srcSet="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png?scale-down-to=512 512w,https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png 612w"
                                      src="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li
                            aria-hidden="true"
                            style={{ willChange: "transform" }}
                          >
                            <div
                              className="mix-blend-hard-light flex flex-row items-start w-min h-min relative overflow-visible"
                              data-framer-name="Logo Ticker Contents"
                              style={{ flexShrink: 0, opacity: 0.7 }}
                            >
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 827"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="640"
                                      height="80"
                                      sizes="143px"
                                      srcSet="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png?scale-down-to=512 512w,https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png 640w"
                                      src="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  data-framer-component-type="SVG"
                                  data-framer-name="1-01 1"
                                  data-parentsize="0"
                                  data-constraints="[object Object]"
                                  data-rotation="0"
                                  data-shadows=""
                                  className="h-16 flex-none w-36 relative"
                                  aria-hidden="true"
                                  style={{
                                    imageRendering: "pixelated",
                                    flexShrink: 0,
                                    fill: "rgb(0, 0, 0)",
                                    color: "rgb(0, 0, 0)",
                                    opacity: 1,
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                      aspectRatio: "inherit",
                                    }}
                                  >
                                    <svg
                                      width="209"
                                      height="66"
                                      viewBox="0 0 209 66"
                                      fill="none"
                                      id="svg293641252_38408"
                                      className="w-full h-full"
                                    >
                                      <g opacity="0.8">
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask0_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="20"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask0_2700_1408)">
                                          <path
                                            d="M33.9172 24.1309H14.9902V42.3831H33.9172V24.1309Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask1_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="31"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask1_2700_1408)">
                                          <path
                                            d="M36.9362 11.6904H6.39746V26.3088H36.9362V11.6904Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask2_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="12"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask2_2700_1408)">
                                          <path
                                            d="M7.72732 8.02869L1.68652 24.5986L16.4327 29.9745L22.4735 13.4046L7.72732 8.02869Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask3_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="12"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask3_2700_1408)">
                                          <path
                                            d="M15.9884 21.1145L9.53418 40.5732L24.0833 45.399L30.5375 25.9402L15.9884 21.1145Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M45.7428 18.0706L45.1628 21.6808H43.0322L44.5473 12.1641H51.1877L50.9273 13.9159H46.4057L46.0269 16.3188H49.9567L49.6726 18.0706H45.7428Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M54.5249 21.4908C54.3947 21.5618 54.2527 21.621 54.0988 21.6684C53.9567 21.7157 53.7792 21.7512 53.5898 21.7867C53.3886 21.8222 53.1755 21.8341 52.9388 21.8341C52.3588 21.8341 51.9563 21.6802 51.7078 21.3724C51.4592 21.0647 51.3408 20.6622 51.3408 20.1769C51.3408 20.0822 51.3408 19.9757 51.3527 19.8692C51.3527 19.7626 51.3763 19.6679 51.3882 19.5614L52.6074 11.832H54.6906L53.5069 19.372C53.4833 19.5022 53.4714 19.6324 53.4714 19.739C53.4714 20.0822 53.6253 20.248 53.9212 20.248C53.9922 20.248 54.0633 20.2479 54.1343 20.2361C54.2053 20.2361 54.2763 20.2124 54.3355 20.2006C54.4065 20.1888 54.4776 20.1651 54.5367 20.1296V21.4908H54.5249Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M55.6025 21.6805L56.7152 14.5903H58.7985L57.6858 21.6805H55.6025ZM59.2956 12.5544C59.2956 12.8977 59.1891 13.1936 58.976 13.4421C58.763 13.6907 58.4078 13.8091 57.9225 13.8091C57.5556 13.8091 57.2952 13.7262 57.1295 13.5724C56.9756 13.4066 56.8927 13.2054 56.8927 12.945C56.8927 12.6017 56.9993 12.3177 57.2123 12.0691C57.4254 11.8324 57.7805 11.7021 58.2658 11.7021C58.6327 11.7021 58.8932 11.785 59.0589 11.9389C59.2127 12.0928 59.2956 12.3058 59.2956 12.5662"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M62.1241 14.5903L62.1951 15.5727C62.2543 15.5135 62.3372 15.4189 62.4437 15.2887C62.5502 15.1584 62.7041 15.0282 62.8935 14.9099C63.0829 14.7915 63.296 14.685 63.5564 14.5903C63.8168 14.4956 64.1009 14.4482 64.4205 14.4482C64.74 14.4482 65.0241 14.5074 65.2964 14.6258C65.5686 14.7442 65.8054 14.9217 66.0066 15.1584C66.2078 15.3952 66.3735 15.6793 66.48 16.0344C66.5984 16.3895 66.6576 16.7919 66.6576 17.2535C66.6576 17.8454 66.5629 18.4135 66.3854 18.9699C66.2078 19.5262 65.9356 20.0115 65.5686 20.4376C65.2017 20.8638 64.7519 21.207 64.2192 21.4556C63.6866 21.7042 63.0474 21.8344 62.3372 21.8344C62.1596 21.8344 61.9821 21.8344 61.8282 21.8107C61.6625 21.787 61.5086 21.7752 61.3547 21.7397L61.3311 22.1066L60.9641 24.4384H58.8809L60.4433 14.6021H62.1241V14.5903ZM61.6388 20.0707C61.7335 20.0944 61.84 20.1299 61.9466 20.1535C62.0413 20.1772 62.1478 20.1891 62.2662 20.2127C62.3727 20.2364 62.4911 20.2364 62.6094 20.2364C62.9409 20.2364 63.2249 20.1654 63.4735 20.0115C63.7221 19.8576 63.9233 19.6564 64.089 19.4078C64.2547 19.1593 64.3731 18.8752 64.456 18.5556C64.5388 18.236 64.5743 17.9164 64.5743 17.585C64.5743 17.3009 64.5507 17.076 64.4915 16.8866C64.4323 16.6972 64.3731 16.5552 64.2784 16.4368C64.1956 16.3303 64.089 16.2474 63.9707 16.2001C63.8523 16.1527 63.7339 16.1291 63.6037 16.1291C63.4025 16.1291 63.2249 16.1882 63.0474 16.2948C62.8698 16.4013 62.716 16.5315 62.5858 16.6617C62.4556 16.8038 62.3372 16.9458 62.2425 17.076C62.1478 17.218 62.0886 17.3127 62.0413 17.3837L61.627 20.0707H61.6388Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M71.8432 21.6801L70.2097 18.8511H69.8309L69.3811 21.6801H67.2979L68.8603 11.8438H70.9436L70.0558 17.4307C70.1623 17.407 70.2452 17.3833 70.3162 17.3715C70.3754 17.3597 70.4464 17.336 70.5174 17.3123C70.5766 17.2531 70.6477 17.1821 70.7423 17.0756C70.837 16.9691 70.9436 16.8507 71.0619 16.7205C71.1803 16.5903 71.2987 16.4364 71.4289 16.2825C71.5591 16.1286 71.6893 15.9629 71.8313 15.8091C72.1272 15.4421 72.4587 15.0397 72.8138 14.6017H75.0746C75.0154 14.7319 74.8615 14.945 74.613 15.2527C74.3644 15.5605 74.0921 15.9038 73.7844 16.2589C73.4766 16.6258 73.1689 16.9809 72.8611 17.3242C72.5534 17.6793 72.3048 17.9515 72.1154 18.1764L74.1395 21.6919H71.8668L71.8432 21.6801Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M81.477 21.6806H79.7962L79.7251 20.6982C79.7251 20.6982 79.6068 20.8402 79.5002 20.9704C79.3937 21.1006 79.2517 21.219 79.0623 21.3492C78.8729 21.4794 78.6598 21.5859 78.3994 21.6806C78.139 21.7753 77.8549 21.8226 77.5353 21.8226C76.8607 21.8226 76.3162 21.5859 75.89 21.1124C75.4639 20.639 75.2627 19.9288 75.2627 18.9818C75.2627 18.3782 75.3574 17.81 75.5349 17.2537C75.7125 16.6973 75.9847 16.212 76.3517 15.7977C76.7186 15.3835 77.1684 15.052 77.7129 14.8035C78.2574 14.5549 78.8847 14.4365 79.6068 14.4365C79.9856 14.4365 80.3525 14.472 80.7076 14.5312C81.0627 14.5904 81.3823 14.6614 81.6545 14.7324C81.9741 14.8271 82.2819 14.9218 82.566 15.0165L81.4888 21.6806H81.477ZM80.2815 16.2002C80.1868 16.1765 80.0802 16.141 79.9737 16.1173C79.879 16.0937 79.7725 16.0818 79.6541 16.0582C79.5476 16.0345 79.4292 16.0345 79.3109 16.0345C78.9794 16.0345 78.6953 16.1055 78.4468 16.2594C78.1982 16.4133 77.997 16.6145 77.8313 16.8631C77.6656 17.1116 77.5472 17.3957 77.4643 17.7153C77.3815 18.0349 77.346 18.3545 77.346 18.6859C77.346 18.97 77.3696 19.1949 77.417 19.3843C77.4643 19.5737 77.5353 19.7157 77.63 19.8341C77.7247 19.9406 77.8194 20.0235 77.9378 20.0708C78.0562 20.1182 78.1745 20.1418 78.3047 20.1418C78.506 20.1418 78.6835 20.0826 78.8611 19.9761C79.0386 19.8696 79.1925 19.7394 79.3227 19.6092C79.4529 19.4671 79.5713 19.3251 79.666 19.1949C79.7606 19.0529 79.8198 18.9582 79.8672 18.8871L80.2815 16.2002Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M85.905 14.5903L85.9997 15.5846C86.0944 15.4662 86.2128 15.3478 86.3667 15.2176C86.5205 15.0874 86.7099 14.9691 86.923 14.8507C87.1361 14.7323 87.3846 14.6376 87.645 14.5666C87.9173 14.4956 88.2132 14.4482 88.5328 14.4482L88.1658 16.2948C88.1658 16.2948 88.1185 16.2948 88.083 16.2829C88.0593 16.2829 88.012 16.2829 87.9646 16.2829C87.9173 16.2829 87.8581 16.2829 87.7989 16.2829C87.503 16.2829 87.2307 16.3421 86.994 16.4487C86.7573 16.5552 86.5561 16.6735 86.3785 16.8038C86.1773 16.9576 86.0116 17.1233 85.8577 17.3009L85.1711 21.716H83.0879L84.2005 14.6258H85.8814L85.905 14.5903Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M92.8757 21.4677C92.7218 21.5387 92.5561 21.5979 92.3904 21.6571C92.2365 21.7044 92.059 21.7399 91.8577 21.7755C91.6565 21.811 91.4198 21.8346 91.1594 21.8346C90.5202 21.8346 90.0231 21.6926 89.6798 21.3967C89.3247 21.1008 89.159 20.6391 89.159 19.9881C89.159 19.8934 89.159 19.7869 89.1708 19.6685C89.1708 19.562 89.1945 19.4318 89.2063 19.3134L89.7035 16.2359H88.8867L89.1235 14.5906H89.9994L90.532 12.7559H92.3549L92.059 14.5906H93.8818L93.5622 16.2359H91.8341L91.3369 19.3134C91.3369 19.3134 91.3251 19.3963 91.3133 19.4436C91.3133 19.4791 91.3133 19.5265 91.3133 19.562C91.3133 19.9644 91.5618 20.1657 92.059 20.1657C92.2957 20.1657 92.5088 20.1301 92.6745 20.071C92.7692 20.0473 92.8402 20.0118 92.8994 19.9763V21.4677H92.8757Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M48.4656 30.0965C47.6962 30.0965 46.9978 30.2267 46.3705 30.4871C45.7431 30.7475 45.1986 31.1144 44.7488 31.5997C44.299 32.085 43.9439 32.6532 43.6954 33.3279C43.4468 34.0026 43.3284 34.7483 43.3284 35.565C43.3284 36.3108 43.435 36.9381 43.6362 37.4589C43.8374 37.9797 44.1215 38.4059 44.4766 38.7255C44.8317 39.045 45.246 39.2818 45.7313 39.4357C46.2166 39.5895 46.7374 39.6606 47.2937 39.6606C47.6488 39.6606 47.9684 39.6369 48.2644 39.6014C48.5484 39.5659 48.8088 39.5067 49.0219 39.4357C49.2705 39.3646 49.5072 39.2818 49.7203 39.1871L49.9097 41.803C49.6729 41.9095 49.4007 42.0042 49.0811 42.0871C48.8088 42.1581 48.4656 42.2173 48.0631 42.2765C47.6607 42.3357 47.1872 42.3712 46.6309 42.3712C44.3937 42.3712 42.7248 41.803 41.6239 40.6548C40.5231 39.5067 39.9668 37.9206 39.9668 35.8965C39.9668 34.6891 40.1562 33.5646 40.535 32.5348C40.9137 31.4932 41.4582 30.6054 42.1684 29.8361C42.8786 29.0785 43.7546 28.4748 44.7843 28.0369C45.8141 27.5989 46.9741 27.374 48.2762 27.374C48.8562 27.374 49.3652 27.4095 49.8268 27.4924C50.2884 27.5634 50.679 27.6463 50.9868 27.7291C51.3537 27.8357 51.6852 27.954 51.9692 28.0842L51.046 30.641C50.7974 30.5344 50.5607 30.4397 50.3358 30.3687C50.1109 30.2977 49.8386 30.2385 49.5072 30.1793C49.1876 30.1201 48.8325 30.0965 48.4419 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M56.668 42.3821C55.9578 42.3821 55.3068 42.2874 54.715 42.0862C54.1231 41.8849 53.626 41.589 53.1999 41.1984C52.7856 40.8078 52.4541 40.3107 52.2174 39.7188C51.9807 39.127 51.8623 38.4286 51.8623 37.6356C51.8623 36.6649 52.0043 35.7772 52.2884 34.9723C52.5725 34.1674 52.9868 33.4809 53.5076 32.9009C54.0284 32.3209 54.6558 31.8829 55.4015 31.5633C56.1472 31.2437 56.9639 31.0898 57.8754 31.0898C59.5799 31.0898 60.8346 31.5041 61.6631 32.3209C62.4799 33.1494 62.8941 34.3094 62.8941 35.8127C62.8941 36.7596 62.7521 37.6356 62.468 38.4405C62.1839 39.2454 61.7815 39.9319 61.2488 40.5237C60.7162 41.1037 60.0652 41.5654 59.2958 41.8968C58.5264 42.2282 57.6386 42.3939 56.6562 42.3939M55.0464 37.6237C55.0464 38.3221 55.1884 38.8784 55.4843 39.3045C55.7803 39.7188 56.2656 39.9319 56.9521 39.9319C57.3782 39.9319 57.757 39.8254 58.1003 39.6241C58.4435 39.4229 58.7395 39.1388 58.9762 38.7719C59.2129 38.4049 59.4023 37.9788 59.5207 37.4698C59.639 36.9727 59.7101 36.4282 59.7101 35.8364C59.7101 35.1143 59.568 34.5462 59.2721 34.1556C58.9762 33.7649 58.4672 33.5637 57.757 33.5637C57.3309 33.5637 56.9521 33.6703 56.6207 33.8715C56.2892 34.0727 56.0052 34.3568 55.7684 34.7119C55.5317 35.067 55.3541 35.4931 55.2358 36.0021C55.1174 36.4992 55.0464 37.0437 55.0464 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M68.1729 31.304L68.2913 32.8073C68.5162 32.4758 68.7885 32.1918 69.1317 31.9432C69.4158 31.7183 69.7946 31.5289 70.2444 31.3514C70.6942 31.1738 71.2268 31.0791 71.8542 31.0791C72.5999 31.0791 73.2036 31.233 73.6889 31.5526C74.1742 31.8722 74.5174 32.3101 74.7187 32.8901C74.8015 32.7954 74.9436 32.6416 75.1448 32.4522C75.346 32.2509 75.5946 32.0497 75.9142 31.8485C76.2338 31.6473 76.6125 31.4697 77.0505 31.3158C77.4884 31.162 77.9738 31.0909 78.5064 31.0909C79.4889 31.0909 80.2464 31.3632 80.7791 31.9195C81.3117 32.464 81.5721 33.2334 81.5721 34.204C81.5721 34.3579 81.5721 34.5118 81.5485 34.6538C81.5366 34.8077 81.5129 34.9616 81.4893 35.1273L80.3766 42.1583H77.1925L78.2578 35.4114C78.2697 35.3285 78.2815 35.2456 78.2934 35.1628C78.2934 35.0799 78.2934 35.0089 78.2934 34.9379C78.2934 34.4999 78.1868 34.1803 77.9738 33.9673C77.7607 33.766 77.4766 33.6595 77.1215 33.6595C76.7664 33.6595 76.4587 33.7542 76.1746 33.9318C75.8905 34.1211 75.6419 34.3224 75.4289 34.5591C75.1803 34.8195 74.9672 35.1273 74.766 35.4587L73.7125 42.1465H70.5285L71.6174 35.1865C71.6174 35.1865 71.6174 35.0799 71.6174 35.0444C71.6174 35.0089 71.6174 34.9616 71.6174 34.926C71.6174 34.4999 71.5109 34.1803 71.2978 33.9673C71.0848 33.7542 70.8007 33.6477 70.4456 33.6477C70.0905 33.6477 69.7709 33.7424 69.4868 33.9199C69.2027 34.1093 68.966 34.3105 68.7529 34.5473C68.5044 34.8077 68.2913 35.1154 68.0901 35.4469L67.0366 42.1346H63.8525L65.557 31.2922H68.1256L68.1729 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M86.9933 31.304L87.1116 32.8073C87.3365 32.4758 87.6088 32.1918 87.952 31.9432C88.2361 31.7183 88.6149 31.5289 89.0647 31.3514C89.5145 31.1738 90.0471 31.0791 90.6745 31.0791C91.4202 31.0791 92.0239 31.233 92.5092 31.5526C92.9945 31.8722 93.3378 32.3101 93.539 32.8901C93.6218 32.7954 93.7639 32.6416 93.9651 32.4522C94.1663 32.2509 94.4149 32.0497 94.7345 31.8485C95.0541 31.6473 95.4329 31.4697 95.8708 31.3158C96.3088 31.162 96.7941 31.0909 97.3267 31.0909C98.3092 31.0909 99.0667 31.3632 99.5994 31.9195C100.132 32.464 100.392 33.2334 100.392 34.204C100.392 34.3579 100.392 34.5118 100.369 34.6538C100.357 34.8077 100.333 34.9616 100.31 35.1273L99.1969 42.1583H96.0129L97.0782 35.4114C97.09 35.3285 97.1018 35.2456 97.1137 35.1628C97.1137 35.0799 97.1137 35.0089 97.1137 34.9379C97.1137 34.4999 97.0071 34.1803 96.7941 33.9673C96.581 33.766 96.2969 33.6595 95.9418 33.6595C95.5867 33.6595 95.279 33.7542 94.9949 33.9318C94.7108 34.1211 94.4622 34.3224 94.2492 34.5591C94.0006 34.8195 93.7875 35.1273 93.5863 35.4587L92.5329 42.1465H89.3488L90.4378 35.1865C90.4378 35.1865 90.4378 35.0799 90.4378 35.0444C90.4378 35.0089 90.4378 34.9616 90.4378 34.926C90.4378 34.4999 90.3312 34.1803 90.1182 33.9673C89.9051 33.7542 89.621 33.6477 89.2659 33.6477C88.9108 33.6477 88.5912 33.7424 88.3071 33.9199C88.0231 34.1093 87.7863 34.3105 87.5733 34.5473C87.3247 34.8077 87.1116 35.1154 86.9104 35.4469L85.8569 42.1346H82.6729L84.3773 31.2922H86.9459L86.9933 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M108.193 31.0792C109.46 31.0792 110.395 31.3633 111.01 31.9433C111.626 32.5233 111.934 33.2453 111.934 34.1213C111.934 34.6421 111.815 35.1274 111.579 35.5772C111.342 36.027 110.987 36.4058 110.49 36.7372C109.992 37.0686 109.365 37.329 108.608 37.5066C107.85 37.696 106.939 37.7906 105.885 37.7906H105.471C105.329 37.7906 105.187 37.7906 105.033 37.767C105.033 37.8262 105.033 37.8735 105.033 37.9209C105.033 37.9682 105.033 38.0155 105.033 38.0511C105.033 38.6902 105.21 39.1637 105.554 39.4715C105.909 39.7792 106.453 39.9213 107.211 39.9213C107.625 39.9213 108.016 39.8857 108.383 39.8147C108.75 39.7437 109.069 39.6609 109.353 39.5662C109.685 39.4596 109.981 39.3294 110.241 39.1992L110.596 41.4837C110.277 41.6494 109.933 41.8033 109.543 41.9335C109.199 42.04 108.797 42.1466 108.323 42.2294C107.862 42.3123 107.317 42.3596 106.714 42.3596C105.021 42.3596 103.79 41.9453 103.009 41.1286C102.228 40.3 101.837 39.1992 101.837 37.7906C101.837 36.8911 101.979 36.027 102.275 35.2102C102.571 34.3935 102.997 33.6833 103.541 33.0678C104.086 32.4523 104.761 31.967 105.542 31.6119C106.335 31.2449 107.211 31.0674 108.181 31.0674M105.258 35.8021C106.382 35.8021 107.282 35.6837 107.945 35.447C108.608 35.2102 108.939 34.8315 108.939 34.3107C108.939 34.0384 108.844 33.8017 108.643 33.6123C108.442 33.4229 108.146 33.3282 107.743 33.3282C107.163 33.3282 106.643 33.5413 106.181 33.9792C105.719 34.4172 105.412 35.0209 105.258 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M117.036 31.304L117.178 32.8309C117.32 32.6534 117.509 32.464 117.746 32.2628C117.983 32.0616 118.267 31.8722 118.598 31.6946C118.93 31.5171 119.297 31.3632 119.711 31.2567C120.125 31.1383 120.575 31.0791 121.072 31.0791L120.516 33.8962C120.516 33.8962 120.445 33.8962 120.397 33.8726C120.362 33.8726 120.303 33.8726 120.22 33.8726C120.149 33.8726 120.054 33.8726 119.959 33.8726C119.51 33.8726 119.095 33.9554 118.74 34.1211C118.373 34.2869 118.066 34.4644 117.805 34.6538C117.509 34.8905 117.237 35.1391 117 35.4114L115.947 42.1583H112.763L114.467 31.3158H117.036V31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M129.073 33.8136C128.907 33.7544 128.706 33.7071 128.481 33.6597C128.244 33.6124 127.996 33.5887 127.723 33.5887C127.202 33.5887 126.729 33.6834 126.303 33.861C125.877 34.0504 125.522 34.2989 125.226 34.6304C124.93 34.9618 124.705 35.3524 124.551 35.8022C124.397 36.252 124.314 36.761 124.314 37.3055C124.314 38.2406 124.539 38.9034 125.001 39.294C125.462 39.6846 126.09 39.8859 126.907 39.8859C127.179 39.8859 127.439 39.874 127.664 39.8385C127.901 39.803 128.09 39.7675 128.244 39.7202C128.422 39.661 128.587 39.6018 128.741 39.5308L128.942 41.8744C128.741 41.9691 128.493 42.052 128.22 42.123C127.984 42.194 127.7 42.2532 127.345 42.3006C126.989 42.3479 126.599 42.3716 126.137 42.3716C125.368 42.3716 124.681 42.2769 124.054 42.0875C123.427 41.8981 122.906 41.614 122.468 41.2353C122.03 40.8565 121.687 40.3593 121.45 39.7557C121.213 39.152 121.095 38.4299 121.095 37.5895C121.095 36.6544 121.237 35.7904 121.533 34.9973C121.829 34.2042 122.243 33.5177 122.799 32.9259C123.344 32.3459 124.018 31.8842 124.811 31.5528C125.605 31.2214 126.504 31.0557 127.487 31.0557C127.948 31.0557 128.362 31.0912 128.729 31.1622C129.096 31.2332 129.404 31.3042 129.665 31.3634C129.96 31.4581 130.233 31.5646 130.469 31.6712L129.605 34.0148C129.44 33.932 129.262 33.861 129.073 33.7899"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M137.441 31.0792C138.708 31.0792 139.643 31.3633 140.258 31.9433C140.874 32.5233 141.182 33.2453 141.182 34.1213C141.182 34.6421 141.063 35.1274 140.827 35.5772C140.59 36.027 140.235 36.4058 139.738 36.7372C139.24 37.0686 138.613 37.329 137.856 37.5066C137.098 37.696 136.187 37.7906 135.133 37.7906H134.719C134.577 37.7906 134.435 37.7906 134.281 37.767C134.281 37.8262 134.281 37.8735 134.281 37.9209C134.281 37.9682 134.281 38.0155 134.281 38.0511C134.281 38.6902 134.458 39.1637 134.802 39.4715C135.157 39.7792 135.701 39.9213 136.459 39.9213C136.873 39.9213 137.264 39.8857 137.631 39.8147C137.998 39.7437 138.329 39.6609 138.601 39.5662C138.933 39.4596 139.229 39.3294 139.489 39.1992L139.844 41.4837C139.525 41.6494 139.181 41.8033 138.791 41.9335C138.447 42.04 138.045 42.1466 137.571 42.2294C137.11 42.3123 136.565 42.3596 135.962 42.3596C134.269 42.3596 133.038 41.9453 132.257 41.1286C131.476 40.3 131.085 39.1992 131.085 37.7906C131.085 36.8911 131.227 36.027 131.523 35.2102C131.819 34.3935 132.245 33.6833 132.789 33.0678C133.334 32.4523 134.009 31.967 134.79 31.6119C135.583 31.2449 136.459 31.0674 137.429 31.0674M134.506 35.8021C135.63 35.8021 136.53 35.6837 137.193 35.447C137.856 35.2102 138.187 34.8315 138.187 34.3107C138.187 34.0384 138.092 33.8017 137.891 33.6123C137.69 33.4229 137.394 33.3282 136.991 33.3282C136.411 33.3282 135.891 33.5413 135.429 33.9792C134.967 34.4172 134.66 35.0209 134.506 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M155.505 30.0965C154.735 30.0965 154.037 30.2267 153.41 30.4871C152.782 30.7475 152.238 31.1144 151.788 31.5997C151.338 32.085 150.983 32.6532 150.734 33.3279C150.486 34.0026 150.367 34.7483 150.367 35.565C150.367 36.3108 150.474 36.9381 150.675 37.4589C150.876 37.9797 151.161 38.4059 151.516 38.7255C151.871 39.045 152.285 39.2818 152.77 39.4357C153.256 39.5895 153.776 39.6606 154.333 39.6606C154.688 39.6606 155.007 39.6369 155.303 39.6014C155.587 39.5659 155.848 39.5067 156.061 39.4357C156.31 39.3646 156.546 39.2818 156.759 39.1871L156.949 41.803C156.712 41.9095 156.44 42.0042 156.12 42.0871C155.848 42.1581 155.505 42.2173 155.102 42.2765C154.7 42.3357 154.226 42.3712 153.67 42.3712C151.433 42.3712 149.764 41.803 148.663 40.6548C147.562 39.5067 147.006 37.9206 147.006 35.8965C147.006 34.6891 147.195 33.5646 147.574 32.5348C147.953 31.505 148.497 30.6054 149.207 29.8361C149.918 29.0785 150.794 28.4748 151.823 28.0369C152.853 27.5989 154.013 27.374 155.315 27.374C155.895 27.374 156.404 27.4095 156.866 27.4924C157.327 27.5634 157.718 27.6463 158.026 27.7291C158.393 27.8357 158.724 27.954 159.008 28.0842L158.085 30.641C157.836 30.5344 157.6 30.4397 157.375 30.3687C157.15 30.2977 156.878 30.2385 156.546 30.1793C156.227 30.1201 155.872 30.0965 155.481 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M164.335 41.8628C164.145 41.9694 163.92 42.0641 163.672 42.1351C163.447 42.2061 163.187 42.2653 162.891 42.3126C162.583 42.36 162.263 42.3836 161.908 42.3836C161.032 42.3836 160.405 42.1469 160.026 41.6734C159.647 41.2 159.458 40.5963 159.458 39.8506C159.458 39.6967 159.458 39.5428 159.482 39.3889C159.494 39.2351 159.517 39.0812 159.541 38.9273L161.411 27.1143H164.595L162.784 38.6314C162.737 38.8326 162.725 39.022 162.725 39.1877C162.725 39.7085 162.95 39.969 163.4 39.969C163.506 39.969 163.625 39.969 163.731 39.9453C163.838 39.9334 163.944 39.9098 164.039 39.8861C164.145 39.8624 164.252 39.8269 164.347 39.7796L164.323 41.8628H164.335Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M170.798 42.3821C170.088 42.3821 169.437 42.2874 168.845 42.0862C168.253 41.8849 167.756 41.589 167.33 41.1984C166.915 40.8078 166.584 40.3107 166.347 39.7188C166.111 39.127 165.992 38.4286 165.992 37.6356C165.992 36.6649 166.134 35.7772 166.43 34.9723C166.714 34.1674 167.117 33.4809 167.649 32.9009C168.17 32.3209 168.797 31.8829 169.543 31.5633C170.289 31.2437 171.106 31.0898 172.017 31.0898C173.722 31.0898 174.976 31.5041 175.805 32.3209C176.633 33.1494 177.036 34.3094 177.036 35.8127C177.036 36.7596 176.894 37.6356 176.61 38.4405C176.326 39.2454 175.923 39.9319 175.391 40.5237C174.858 41.1037 174.207 41.5654 173.438 41.8968C172.668 42.2282 171.78 42.3939 170.798 42.3939M169.188 37.6237C169.188 38.3221 169.33 38.8784 169.626 39.3045C169.922 39.7188 170.407 39.9319 171.094 39.9319C171.52 39.9319 171.899 39.8254 172.242 39.6241C172.585 39.4229 172.881 39.1388 173.118 38.7719C173.355 38.4049 173.544 37.9788 173.662 37.4698C173.781 36.9727 173.852 36.4282 173.852 35.8364C173.852 35.1143 173.71 34.5462 173.414 34.1556C173.118 33.7649 172.609 33.5637 171.899 33.5637C171.473 33.5637 171.094 33.6703 170.762 33.8715C170.431 34.0727 170.147 34.3568 169.91 34.7119C169.673 35.067 169.496 35.4931 169.377 36.0021C169.259 36.4992 169.188 37.0437 169.188 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.811 31.3037L181.746 38.0507C181.734 38.1335 181.722 38.2164 181.71 38.2992C181.71 38.3821 181.71 38.4531 181.71 38.5241C181.71 38.9621 181.817 39.2817 182.03 39.4947C182.243 39.696 182.527 39.8025 182.882 39.8025C183.237 39.8025 183.557 39.7078 183.876 39.5302C184.196 39.3409 184.48 39.1396 184.705 38.9029C184.977 38.6425 185.238 38.3466 185.486 38.0033L186.54 31.3155H189.724L188.019 42.158H185.451L185.332 40.6547C185.048 40.9862 184.717 41.2702 184.35 41.5188C184.018 41.7437 183.616 41.9331 183.143 42.1107C182.669 42.2882 182.125 42.3829 181.509 42.3829C180.527 42.3829 179.769 42.1106 179.236 41.5543C178.704 41.0098 178.443 40.2404 178.443 39.2698C178.443 39.116 178.443 38.9739 178.467 38.82C178.479 38.6662 178.503 38.5123 178.526 38.3466L179.639 31.3155H182.823L182.811 31.3037Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M197.643 42.1462L197.537 40.6429C197.454 40.7494 197.324 40.9033 197.158 41.0927C196.98 41.2821 196.756 41.4715 196.483 41.6609C196.199 41.8503 195.868 42.016 195.477 42.158C195.087 42.3 194.649 42.3711 194.152 42.3711C193.654 42.3711 193.216 42.2764 192.802 42.0988C192.388 41.9213 192.021 41.649 191.713 41.2821C191.405 40.9152 191.157 40.4654 190.979 39.9327C190.802 39.4001 190.707 38.7727 190.707 38.0625C190.707 37.1629 190.849 36.287 191.121 35.4347C191.394 34.5943 191.808 33.8486 192.364 33.1976C192.92 32.5466 193.607 32.0258 194.436 31.647C195.264 31.2682 196.223 31.067 197.312 31.067C197.584 31.067 197.845 31.0788 198.093 31.1025C198.342 31.1262 198.578 31.1617 198.815 31.209L198.851 30.6527L199.407 27.0898H202.591L200.2 42.1343H197.632L197.643 42.1462ZM198.389 33.7776C198.235 33.7421 198.081 33.6947 197.916 33.6592C197.762 33.6356 197.608 33.6 197.43 33.5764C197.265 33.5527 197.087 33.5409 196.909 33.5409C196.401 33.5409 195.963 33.6592 195.584 33.896C195.205 34.1327 194.897 34.4405 194.649 34.8192C194.4 35.198 194.211 35.636 194.092 36.1213C193.974 36.6066 193.903 37.1037 193.903 37.6127C193.903 38.0388 193.938 38.3939 194.021 38.678C194.092 38.9621 194.199 39.187 194.341 39.3527C194.483 39.5184 194.637 39.6486 194.814 39.7078C194.992 39.7788 195.181 39.8143 195.371 39.8143C195.667 39.8143 195.963 39.7315 196.223 39.5658C196.495 39.4 196.732 39.2107 196.933 38.9976C197.134 38.7845 197.312 38.5715 197.454 38.3584C197.596 38.1454 197.703 37.9915 197.75 37.8968L198.389 33.7776Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M107.98 57.7818H106.95L109.258 51.3545H110.383L112.691 57.7818H111.661L109.838 52.5263H109.791L107.968 57.7818H107.98ZM108.158 55.2606H111.496V56.0774H108.158V55.2606Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M168.429 53.4504H167.447C167.412 53.2374 167.34 53.0598 167.234 52.8941C167.127 52.7402 167.009 52.5982 166.855 52.4916C166.701 52.3851 166.536 52.3023 166.358 52.2431C166.18 52.1839 165.979 52.1602 165.778 52.1602C165.411 52.1602 165.08 52.2549 164.784 52.4443C164.488 52.6337 164.263 52.9059 164.097 53.261C163.932 53.6161 163.849 54.0659 163.849 54.5749C163.849 55.0839 163.932 55.5337 164.097 55.9006C164.263 56.2557 164.5 56.528 164.784 56.7174C165.08 56.9067 165.411 56.9896 165.766 56.9896C165.967 56.9896 166.157 56.9659 166.346 56.9067C166.536 56.8476 166.689 56.7647 166.843 56.6582C166.997 56.5516 167.116 56.4214 167.222 56.2557C167.329 56.1019 167.4 55.9125 167.435 55.7112H168.418C168.37 56.0308 168.264 56.3149 168.11 56.5872C167.956 56.8476 167.767 57.0843 167.542 57.2737C167.305 57.4631 167.045 57.617 166.749 57.7235C166.453 57.83 166.121 57.8774 165.766 57.8774C165.21 57.8774 164.713 57.7472 164.275 57.4749C163.837 57.2027 163.494 56.8357 163.245 56.3386C162.996 55.8414 162.866 55.2614 162.866 54.5749C162.866 53.8884 162.996 53.2965 163.245 52.8112C163.494 52.3141 163.837 51.9353 164.275 51.6749C164.713 51.4145 165.21 51.2725 165.754 51.2725C166.098 51.2725 166.417 51.3198 166.713 51.4145C167.009 51.5092 167.269 51.6512 167.506 51.8406C167.743 52.03 167.944 52.2549 168.098 52.5272C168.252 52.7994 168.358 53.1072 168.418 53.4504H168.429Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M171.542 57.8777C171.092 57.8777 170.702 57.7712 170.358 57.5699C170.015 57.3687 169.755 57.0728 169.577 56.7058C169.399 56.3389 169.293 55.9009 169.293 55.4038C169.293 54.9067 169.388 54.4687 169.577 54.0899C169.766 53.7111 170.027 53.4271 170.358 53.214C170.69 53.0009 171.092 52.9062 171.542 52.9062C171.992 52.9062 172.382 53.0128 172.726 53.214C173.057 53.4152 173.329 53.7111 173.507 54.0899C173.684 54.4687 173.791 54.9067 173.791 55.4038C173.791 55.9009 173.696 56.3389 173.507 56.7058C173.317 57.0728 173.057 57.3687 172.726 57.5699C172.394 57.7712 171.992 57.8777 171.542 57.8777ZM171.542 57.0846C171.838 57.0846 172.075 57.0018 172.276 56.8479C172.477 56.694 172.607 56.4928 172.702 56.2324C172.797 55.972 172.844 55.6879 172.844 55.3801C172.844 55.0724 172.797 54.7883 172.702 54.5279C172.607 54.2675 172.465 54.0662 172.276 53.9005C172.086 53.7467 171.838 53.6638 171.542 53.6638C171.246 53.6638 170.997 53.7467 170.808 53.9005C170.619 54.0544 170.477 54.2675 170.382 54.5279C170.287 54.7883 170.24 55.0724 170.24 55.3801C170.24 55.6879 170.287 55.972 170.382 56.2324C170.477 56.4928 170.619 56.694 170.808 56.8479C170.997 57.0018 171.246 57.0846 171.542 57.0846Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M174.834 57.7831V52.9656H175.734V53.7468H175.793C175.887 53.4864 176.053 53.2733 176.29 53.1194C176.515 52.9656 176.787 52.8945 177.107 52.8945C177.426 52.8945 177.698 52.9656 177.923 53.1194C178.136 53.2733 178.302 53.4745 178.409 53.7349H178.456C178.574 53.4745 178.752 53.2733 179.001 53.1194C179.249 52.9656 179.545 52.8945 179.9 52.8945C180.338 52.8945 180.693 53.0366 180.977 53.3088C181.249 53.5811 181.392 53.9953 181.392 54.5517V57.7831H180.456V54.6345C180.456 54.3031 180.362 54.0664 180.184 53.9243C180.007 53.7823 179.794 53.6994 179.545 53.6994C179.237 53.6994 179.001 53.7941 178.835 53.9835C178.669 54.1729 178.586 54.4096 178.586 54.7056V57.7831H177.651V54.5753C177.651 54.3149 177.568 54.1019 177.403 53.948C177.237 53.7941 177.024 53.7113 176.763 53.7113C176.586 53.7113 176.42 53.7586 176.266 53.8533C176.112 53.948 175.994 54.0782 175.911 54.2439C175.816 54.4096 175.769 54.599 175.769 54.8239V57.7949H174.834V57.7831Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.646 59.594V52.9654H183.557V53.7467H183.64C183.699 53.652 183.77 53.5336 183.877 53.4034C183.983 53.2732 184.125 53.1548 184.303 53.0601C184.48 52.9654 184.729 52.9062 185.025 52.9062C185.415 52.9062 185.759 53.0009 186.066 53.2022C186.374 53.4034 186.611 53.6875 186.788 54.0544C186.966 54.4214 187.049 54.8711 187.049 55.392C187.049 55.9128 186.966 56.3626 186.788 56.7295C186.611 57.0964 186.374 57.3924 186.078 57.5818C185.77 57.783 185.427 57.8777 185.037 57.8777C184.741 57.8777 184.504 57.8303 184.314 57.7356C184.125 57.6409 183.983 57.5226 183.877 57.3924C183.77 57.2622 183.687 57.1438 183.64 57.0373H183.581V59.594H182.646ZM183.569 55.3801C183.569 55.7234 183.616 56.0193 183.711 56.2679C183.806 56.5283 183.948 56.7177 184.137 56.8716C184.326 57.0136 184.551 57.0846 184.823 57.0846C185.096 57.0846 185.332 57.0136 185.522 56.8597C185.711 56.7058 185.853 56.5046 185.948 56.2442C186.043 55.9838 186.09 55.6997 186.09 55.3801C186.09 55.0605 186.043 54.7765 185.948 54.5279C185.853 54.2793 185.711 54.0781 185.522 53.9242C185.332 53.7822 185.096 53.6993 184.812 53.6993C184.528 53.6993 184.314 53.7703 184.125 53.9124C183.936 54.0544 183.794 54.2438 183.699 54.5042C183.604 54.7528 183.557 55.0487 183.557 55.3801H183.569Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M189.499 57.8895C189.191 57.8895 188.919 57.8303 188.67 57.7238C188.421 57.6054 188.232 57.4397 188.09 57.2267C187.948 57.0136 187.877 56.7414 187.877 56.4218C187.877 56.1495 187.924 55.9246 188.031 55.7471C188.137 55.5695 188.279 55.4275 188.457 55.3328C188.634 55.2263 188.836 55.1552 189.049 55.096C189.274 55.0487 189.499 55.0014 189.723 54.9777C190.008 54.9422 190.244 54.9185 190.422 54.8948C190.599 54.8711 190.73 54.8356 190.812 54.7883C190.895 54.7409 190.931 54.6581 190.931 54.5397V54.516C190.931 54.2438 190.86 54.0307 190.694 53.8769C190.54 53.723 190.315 53.652 190.008 53.652C189.7 53.652 189.439 53.723 189.262 53.865C189.084 54.0071 188.954 54.1609 188.883 54.3267L188.007 54.1254C188.114 53.8295 188.268 53.5928 188.469 53.4152C188.67 53.2377 188.907 53.1075 189.167 53.0246C189.428 52.9418 189.712 52.9062 189.996 52.9062C190.185 52.9062 190.386 52.9299 190.611 52.9773C190.836 53.0246 191.026 53.1075 191.215 53.2258C191.404 53.3442 191.558 53.5099 191.677 53.7348C191.795 53.9597 191.854 54.2438 191.854 54.5871V57.783H190.943V57.1201H190.907C190.848 57.2385 190.753 57.3569 190.635 57.4752C190.517 57.5936 190.363 57.6883 190.173 57.7711C189.984 57.854 189.759 57.8895 189.487 57.8895H189.499ZM189.7 57.132C189.96 57.132 190.185 57.0846 190.363 56.9781C190.552 56.8716 190.694 56.7414 190.789 56.5756C190.883 56.4099 190.931 56.2324 190.931 56.043V55.4275C190.931 55.4275 190.836 55.4867 190.741 55.5222C190.647 55.5458 190.54 55.5695 190.422 55.5932C190.303 55.6169 190.185 55.6287 190.067 55.6524C189.948 55.676 189.854 55.676 189.783 55.6879C189.605 55.7116 189.439 55.7471 189.286 55.8062C189.132 55.8654 189.013 55.9365 188.93 56.043C188.836 56.1495 188.8 56.2797 188.8 56.4454C188.8 56.6822 188.883 56.8479 189.061 56.9663C189.238 57.0846 189.451 57.1438 189.712 57.1438L189.7 57.132Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M194.069 54.9186V57.7831H193.134V52.9656H194.033V53.7468H194.093C194.199 53.4864 194.377 53.2851 194.613 53.1313C194.85 52.9774 195.146 52.8945 195.513 52.8945C195.844 52.8945 196.128 52.9655 196.377 53.0958C196.626 53.226 196.815 53.439 196.945 53.7113C197.087 53.9835 197.146 54.3149 197.146 54.7174V57.7831H196.211V54.8358C196.211 54.4925 196.117 54.2084 195.939 54.019C195.762 53.8296 195.501 53.7231 195.193 53.7231C194.98 53.7231 194.779 53.7704 194.613 53.8651C194.448 53.9598 194.317 54.1019 194.211 54.2794C194.104 54.457 194.069 54.6819 194.069 54.9305V54.9186Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M198.826 59.5817C198.684 59.5817 198.554 59.5817 198.447 59.5462C198.341 59.5107 198.246 59.4988 198.187 59.4752L198.412 58.7058C198.672 58.7768 198.885 58.7768 199.063 58.7176C199.24 58.6584 199.382 58.469 199.501 58.1613L199.619 57.8417L197.855 52.9531H198.862L200.081 56.6935H200.128L201.347 52.9531H202.365L200.377 58.4217C200.282 58.6703 200.164 58.8833 200.022 59.049C199.88 59.2148 199.714 59.345 199.513 59.4397C199.311 59.5343 199.086 59.5699 198.826 59.5699V59.5817Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M140.957 54.8821C140.957 53.7813 140.484 52.7988 138.886 52.7988C138.069 52.7988 137.406 53.0356 137.051 53.2368L137.312 54.1245C137.643 53.9233 138.152 53.7576 138.649 53.7576C139.466 53.7576 139.596 54.2192 139.596 54.5152V54.5862C137.821 54.5862 136.708 55.1899 136.708 56.4445C136.708 57.2021 137.276 57.9241 138.27 57.9241C138.874 57.9241 139.383 57.6756 139.691 57.2968H139.726C139.726 57.2968 139.928 58.1372 141.04 57.8176C140.981 57.4625 140.957 57.0956 140.957 56.6339V54.8939V54.8821ZM139.632 56.0539C139.632 56.1486 139.632 56.2315 139.596 56.3143C139.49 56.6576 139.146 56.9417 138.708 56.9417C138.341 56.9417 138.046 56.7286 138.046 56.2907C138.046 55.616 138.791 55.4384 139.632 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M113.852 51.296C113.852 51.296 115.012 56.0307 115.189 56.7883C115.402 57.6879 115.793 58.0193 116.917 57.7944L117.639 54.8589C117.817 54.1368 117.947 53.616 118.065 52.8703H118.089C118.172 53.616 118.29 54.1368 118.444 54.8589C118.444 54.8589 118.74 56.1964 118.894 56.8948C119.048 57.5932 119.462 58.0311 120.563 57.7944L122.279 51.2842H120.894L120.303 54.1013C120.149 54.9181 120.007 55.5572 119.888 56.303H119.865C119.77 55.5691 119.64 54.9536 119.474 54.1487L118.858 51.2842H117.414L116.763 54.0776C116.574 54.9299 116.408 55.6164 116.29 56.3385H116.266C116.148 55.6638 116.006 54.7997 115.84 53.9711C115.84 53.9711 115.45 51.9707 115.319 51.2842"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.138 54.8821C126.138 53.7813 125.664 52.7988 124.067 52.7988C123.25 52.7988 122.587 53.0356 122.244 53.2368L122.504 54.1245C122.824 53.9233 123.344 53.7576 123.842 53.7576C124.658 53.7576 124.789 54.2192 124.789 54.5152V54.5862C123.013 54.5862 121.9 55.1899 121.9 56.4445C121.9 57.2021 122.469 57.9241 123.463 57.9241C124.078 57.9241 124.587 57.6756 124.883 57.2968H124.919C124.919 57.2968 125.12 58.1372 126.233 57.8176C126.173 57.4625 126.162 57.0956 126.162 56.6339V54.8939L126.138 54.8821ZM124.812 56.0539C124.812 56.1486 124.812 56.2315 124.777 56.3143C124.67 56.6576 124.327 56.9417 123.877 56.9417C123.51 56.9417 123.214 56.7286 123.214 56.2907C123.214 55.616 123.96 55.4384 124.8 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.859 51.2959V57.7943H128.173V56.4094V51.2959H126.859Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M145.005 51.2959V56.0898C145.005 56.7526 145.135 57.2143 145.395 57.4983C145.632 57.7469 146.011 57.9126 146.473 57.9126C146.863 57.9126 147.254 57.8416 147.431 57.7706V56.7408C147.278 56.7763 147.124 56.8 146.911 56.8C146.461 56.8 146.307 56.5159 146.307 55.9241V54.0894H147.455V52.8465H146.307V51.3077"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M141.596 52.9062V57.7948H142.957V55.2972C142.957 55.167 142.957 55.0487 142.981 54.9421C143.087 54.4095 143.478 54.0781 144.058 54.0781C144.223 54.0781 144.33 54.0899 144.448 54.1136V52.8352C144.342 52.8115 144.283 52.8115 144.152 52.8115C143.643 52.8115 143.063 53.1311 142.815 53.8413H142.779V52.9181"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M128.943 52.9055V57.794H130.269V54.9296C130.269 54.7994 130.281 54.6573 130.328 54.5389C130.435 54.243 130.707 53.9116 131.133 53.9116C131.666 53.9116 131.926 54.3614 131.926 55.0124V57.794H133.252V54.894C133.252 54.7638 133.264 54.61 133.311 54.5034C133.418 54.172 133.714 53.9116 134.116 53.9116C134.66 53.9116 134.921 54.3496 134.921 55.1189V57.794H136.247V54.9177C136.247 53.4026 135.477 52.7989 134.601 52.7989C134.223 52.7989 133.915 52.8936 133.631 53.0593C133.394 53.2014 133.193 53.4026 133.015 53.663H132.992C132.778 53.1422 132.293 52.7871 131.642 52.7871C130.814 52.7871 130.435 53.2014 130.222 53.5565H130.198V52.8936"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 52.6929C154.877 52.6929 155.102 52.5627 155.126 52.3852L155.386 49.4496C155.386 49.1537 155.043 48.917 154.617 48.917C154.191 48.917 153.848 49.1537 153.848 49.4496L154.108 52.3852C154.132 52.5627 154.357 52.6929 154.617 52.6929Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 53.6044C153.161 53.3795 153.149 53.1191 153.019 53.0126L150.604 51.3199C150.356 51.1779 149.977 51.3436 149.764 51.7224C149.551 52.0893 149.598 52.5036 149.835 52.6456L152.51 53.8885C152.676 53.9477 152.901 53.8293 153.043 53.6044"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 53.6039C156.357 53.8288 156.57 53.9471 156.748 53.888L159.423 52.6451C159.671 52.5031 159.707 52.0888 159.494 51.7218C159.281 51.3549 158.902 51.1773 158.653 51.3194L156.239 53.012C156.108 53.1304 156.096 53.379 156.227 53.6157"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 56.3496C154.877 56.3496 155.102 56.4917 155.126 56.6574L155.386 59.5929C155.386 59.8888 155.043 60.1137 154.617 60.1137C154.191 60.1137 153.848 59.877 153.848 59.5929L154.108 56.6574C154.132 56.4798 154.357 56.3496 154.617 56.3496Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 55.4383C156.357 55.2134 156.57 55.0832 156.748 55.1542L159.423 56.397C159.671 56.5391 159.707 56.9534 159.494 57.3203C159.281 57.6873 158.902 57.8648 158.653 57.7228L156.239 56.0301C156.108 55.9117 156.096 55.6632 156.227 55.4383"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 55.4391C153.161 55.664 153.149 55.9244 153.019 56.031L150.604 57.7236C150.356 57.8657 149.977 57.7 149.764 57.333C149.551 56.9661 149.598 56.5518 149.835 56.4098L152.51 55.1669C152.676 55.0959 152.901 55.2261 153.043 55.451"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M160.191 57.4636H160.227C160.227 57.4636 160.286 57.4755 160.298 57.511C160.298 57.5465 160.31 57.582 160.322 57.5938H160.404C160.404 57.5938 160.393 57.5583 160.381 57.511C160.381 57.4636 160.345 57.4399 160.322 57.4399C160.322 57.4399 160.393 57.3926 160.393 57.3571C160.393 57.3216 160.381 57.2979 160.369 57.2861C160.345 57.2742 160.31 57.2624 160.251 57.2624C160.191 57.2624 160.156 57.2624 160.12 57.2742V57.5938H160.191V57.4636ZM160.191 57.3216H160.227C160.227 57.3216 160.298 57.3334 160.298 57.3689C160.298 57.4044 160.262 57.4163 160.227 57.4163H160.191V57.3216ZM160.239 57.0967C160.049 57.0967 159.907 57.2387 159.907 57.4281C159.907 57.6175 160.061 57.7595 160.239 57.7595C160.416 57.7595 160.57 57.6175 160.57 57.4281C160.57 57.2387 160.428 57.0967 160.239 57.0967ZM160.239 57.1677C160.381 57.1677 160.487 57.2861 160.487 57.4281C160.487 57.5701 160.381 57.6885 160.239 57.6885C160.097 57.6885 159.99 57.5701 159.99 57.4281C159.99 57.2861 160.097 57.1677 160.239 57.1677Z"
                                          fill="white"
                                        ></path>
                                      </g>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 3"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="660"
                                      height="152"
                                      sizes="151px"
                                      srcSet="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png?scale-down-to=512 512w,https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png 660w"
                                      src="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 10"
                                  style={{ opacity: 0.9 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="308"
                                      height="320"
                                      src="https://framerusercontent.com/images/AxvJApQVT6VUdQhVUf61Fwv6IQ.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 833"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="608"
                                      height="192"
                                      sizes="152px"
                                      srcSet="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png?scale-down-to=512 512w,https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png 608w"
                                      src="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 865"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="612"
                                      height="160"
                                      sizes="139px"
                                      srcSet="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png?scale-down-to=512 512w,https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png 612w"
                                      src="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li
                            aria-hidden="true"
                            style={{ willChange: "transform" }}
                          >
                            <div
                              className="mix-blend-hard-light flex flex-row items-start w-min h-min relative overflow-visible"
                              data-framer-name="Logo Ticker Contents"
                              style={{ flexShrink: 0, opacity: 0.7 }}
                            >
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 827"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="640"
                                      height="80"
                                      sizes="143px"
                                      srcSet="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png?scale-down-to=512 512w,https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png 640w"
                                      src="https://framerusercontent.com/images/uA96vteUwglj4GuJObJVllGGitA.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  data-framer-component-type="SVG"
                                  data-framer-name="1-01 1"
                                  data-parentsize="0"
                                  data-constraints="[object Object]"
                                  data-rotation="0"
                                  data-shadows=""
                                  className="h-16 flex-none w-36 relative"
                                  aria-hidden="true"
                                  style={{
                                    imageRendering: "pixelated",
                                    flexShrink: 0,
                                    fill: "rgb(0, 0, 0)",
                                    color: "rgb(0, 0, 0)",
                                    opacity: 1,
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                      aspectRatio: "inherit",
                                    }}
                                  >
                                    <svg
                                      width="209"
                                      height="66"
                                      viewBox="0 0 209 66"
                                      fill="none"
                                      id="svg293641252_38408"
                                      className="w-full h-full"
                                    >
                                      <g opacity="0.8">
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask0_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="20"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L22.4355 32.677H31.8339L33.9172 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask0_2700_1408)">
                                          <path
                                            d="M33.9172 24.1309H14.9902V42.3831H33.9172V24.1309Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask1_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="31"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L14.766 20.2484H34.8648L36.9362 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask1_2700_1408)">
                                          <path
                                            d="M36.9362 11.6904H6.39746V26.3088H36.9362V11.6904Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask2_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="6"
                                          y="11"
                                          width="12"
                                          height="16"
                                        >
                                          <path
                                            d="M6.39746 11.6904L12.6828 26.3088L17.7844 11.6904H6.39746Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask2_2700_1408)">
                                          <path
                                            d="M7.72732 8.02869L1.68652 24.5986L16.4327 29.9745L22.4735 13.4046L7.72732 8.02869Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                          fill="white"
                                        ></path>
                                        <mask
                                          id="svg293641252_38408_mask3_2700_1408"
                                          style={{ maskType: "luminance" }}
                                          maskUnits="userSpaceOnUse"
                                          x="14"
                                          y="24"
                                          width="12"
                                          height="19"
                                        >
                                          <path
                                            d="M17.4996 24.1309L14.9902 31.6827L19.5829 42.3831L25.0751 24.1309H17.4996Z"
                                            fill="white"
                                          ></path>
                                        </mask>
                                        <g mask="url(#svg293641252_38408_mask3_2700_1408)">
                                          <path
                                            d="M15.9884 21.1145L9.53418 40.5732L24.0833 45.399L30.5375 25.9402L15.9884 21.1145Z"
                                            fill="white"
                                          ></path>
                                        </g>
                                        <path
                                          d="M45.7428 18.0706L45.1628 21.6808H43.0322L44.5473 12.1641H51.1877L50.9273 13.9159H46.4057L46.0269 16.3188H49.9567L49.6726 18.0706H45.7428Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M54.5249 21.4908C54.3947 21.5618 54.2527 21.621 54.0988 21.6684C53.9567 21.7157 53.7792 21.7512 53.5898 21.7867C53.3886 21.8222 53.1755 21.8341 52.9388 21.8341C52.3588 21.8341 51.9563 21.6802 51.7078 21.3724C51.4592 21.0647 51.3408 20.6622 51.3408 20.1769C51.3408 20.0822 51.3408 19.9757 51.3527 19.8692C51.3527 19.7626 51.3763 19.6679 51.3882 19.5614L52.6074 11.832H54.6906L53.5069 19.372C53.4833 19.5022 53.4714 19.6324 53.4714 19.739C53.4714 20.0822 53.6253 20.248 53.9212 20.248C53.9922 20.248 54.0633 20.2479 54.1343 20.2361C54.2053 20.2361 54.2763 20.2124 54.3355 20.2006C54.4065 20.1888 54.4776 20.1651 54.5367 20.1296V21.4908H54.5249Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M55.6025 21.6805L56.7152 14.5903H58.7985L57.6858 21.6805H55.6025ZM59.2956 12.5544C59.2956 12.8977 59.1891 13.1936 58.976 13.4421C58.763 13.6907 58.4078 13.8091 57.9225 13.8091C57.5556 13.8091 57.2952 13.7262 57.1295 13.5724C56.9756 13.4066 56.8927 13.2054 56.8927 12.945C56.8927 12.6017 56.9993 12.3177 57.2123 12.0691C57.4254 11.8324 57.7805 11.7021 58.2658 11.7021C58.6327 11.7021 58.8932 11.785 59.0589 11.9389C59.2127 12.0928 59.2956 12.3058 59.2956 12.5662"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M62.1241 14.5903L62.1951 15.5727C62.2543 15.5135 62.3372 15.4189 62.4437 15.2887C62.5502 15.1584 62.7041 15.0282 62.8935 14.9099C63.0829 14.7915 63.296 14.685 63.5564 14.5903C63.8168 14.4956 64.1009 14.4482 64.4205 14.4482C64.74 14.4482 65.0241 14.5074 65.2964 14.6258C65.5686 14.7442 65.8054 14.9217 66.0066 15.1584C66.2078 15.3952 66.3735 15.6793 66.48 16.0344C66.5984 16.3895 66.6576 16.7919 66.6576 17.2535C66.6576 17.8454 66.5629 18.4135 66.3854 18.9699C66.2078 19.5262 65.9356 20.0115 65.5686 20.4376C65.2017 20.8638 64.7519 21.207 64.2192 21.4556C63.6866 21.7042 63.0474 21.8344 62.3372 21.8344C62.1596 21.8344 61.9821 21.8344 61.8282 21.8107C61.6625 21.787 61.5086 21.7752 61.3547 21.7397L61.3311 22.1066L60.9641 24.4384H58.8809L60.4433 14.6021H62.1241V14.5903ZM61.6388 20.0707C61.7335 20.0944 61.84 20.1299 61.9466 20.1535C62.0413 20.1772 62.1478 20.1891 62.2662 20.2127C62.3727 20.2364 62.4911 20.2364 62.6094 20.2364C62.9409 20.2364 63.2249 20.1654 63.4735 20.0115C63.7221 19.8576 63.9233 19.6564 64.089 19.4078C64.2547 19.1593 64.3731 18.8752 64.456 18.5556C64.5388 18.236 64.5743 17.9164 64.5743 17.585C64.5743 17.3009 64.5507 17.076 64.4915 16.8866C64.4323 16.6972 64.3731 16.5552 64.2784 16.4368C64.1956 16.3303 64.089 16.2474 63.9707 16.2001C63.8523 16.1527 63.7339 16.1291 63.6037 16.1291C63.4025 16.1291 63.2249 16.1882 63.0474 16.2948C62.8698 16.4013 62.716 16.5315 62.5858 16.6617C62.4556 16.8038 62.3372 16.9458 62.2425 17.076C62.1478 17.218 62.0886 17.3127 62.0413 17.3837L61.627 20.0707H61.6388Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M71.8432 21.6801L70.2097 18.8511H69.8309L69.3811 21.6801H67.2979L68.8603 11.8438H70.9436L70.0558 17.4307C70.1623 17.407 70.2452 17.3833 70.3162 17.3715C70.3754 17.3597 70.4464 17.336 70.5174 17.3123C70.5766 17.2531 70.6477 17.1821 70.7423 17.0756C70.837 16.9691 70.9436 16.8507 71.0619 16.7205C71.1803 16.5903 71.2987 16.4364 71.4289 16.2825C71.5591 16.1286 71.6893 15.9629 71.8313 15.8091C72.1272 15.4421 72.4587 15.0397 72.8138 14.6017H75.0746C75.0154 14.7319 74.8615 14.945 74.613 15.2527C74.3644 15.5605 74.0921 15.9038 73.7844 16.2589C73.4766 16.6258 73.1689 16.9809 72.8611 17.3242C72.5534 17.6793 72.3048 17.9515 72.1154 18.1764L74.1395 21.6919H71.8668L71.8432 21.6801Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M81.477 21.6806H79.7962L79.7251 20.6982C79.7251 20.6982 79.6068 20.8402 79.5002 20.9704C79.3937 21.1006 79.2517 21.219 79.0623 21.3492C78.8729 21.4794 78.6598 21.5859 78.3994 21.6806C78.139 21.7753 77.8549 21.8226 77.5353 21.8226C76.8607 21.8226 76.3162 21.5859 75.89 21.1124C75.4639 20.639 75.2627 19.9288 75.2627 18.9818C75.2627 18.3782 75.3574 17.81 75.5349 17.2537C75.7125 16.6973 75.9847 16.212 76.3517 15.7977C76.7186 15.3835 77.1684 15.052 77.7129 14.8035C78.2574 14.5549 78.8847 14.4365 79.6068 14.4365C79.9856 14.4365 80.3525 14.472 80.7076 14.5312C81.0627 14.5904 81.3823 14.6614 81.6545 14.7324C81.9741 14.8271 82.2819 14.9218 82.566 15.0165L81.4888 21.6806H81.477ZM80.2815 16.2002C80.1868 16.1765 80.0802 16.141 79.9737 16.1173C79.879 16.0937 79.7725 16.0818 79.6541 16.0582C79.5476 16.0345 79.4292 16.0345 79.3109 16.0345C78.9794 16.0345 78.6953 16.1055 78.4468 16.2594C78.1982 16.4133 77.997 16.6145 77.8313 16.8631C77.6656 17.1116 77.5472 17.3957 77.4643 17.7153C77.3815 18.0349 77.346 18.3545 77.346 18.6859C77.346 18.97 77.3696 19.1949 77.417 19.3843C77.4643 19.5737 77.5353 19.7157 77.63 19.8341C77.7247 19.9406 77.8194 20.0235 77.9378 20.0708C78.0562 20.1182 78.1745 20.1418 78.3047 20.1418C78.506 20.1418 78.6835 20.0826 78.8611 19.9761C79.0386 19.8696 79.1925 19.7394 79.3227 19.6092C79.4529 19.4671 79.5713 19.3251 79.666 19.1949C79.7606 19.0529 79.8198 18.9582 79.8672 18.8871L80.2815 16.2002Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M85.905 14.5903L85.9997 15.5846C86.0944 15.4662 86.2128 15.3478 86.3667 15.2176C86.5205 15.0874 86.7099 14.9691 86.923 14.8507C87.1361 14.7323 87.3846 14.6376 87.645 14.5666C87.9173 14.4956 88.2132 14.4482 88.5328 14.4482L88.1658 16.2948C88.1658 16.2948 88.1185 16.2948 88.083 16.2829C88.0593 16.2829 88.012 16.2829 87.9646 16.2829C87.9173 16.2829 87.8581 16.2829 87.7989 16.2829C87.503 16.2829 87.2307 16.3421 86.994 16.4487C86.7573 16.5552 86.5561 16.6735 86.3785 16.8038C86.1773 16.9576 86.0116 17.1233 85.8577 17.3009L85.1711 21.716H83.0879L84.2005 14.6258H85.8814L85.905 14.5903Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M92.8757 21.4677C92.7218 21.5387 92.5561 21.5979 92.3904 21.6571C92.2365 21.7044 92.059 21.7399 91.8577 21.7755C91.6565 21.811 91.4198 21.8346 91.1594 21.8346C90.5202 21.8346 90.0231 21.6926 89.6798 21.3967C89.3247 21.1008 89.159 20.6391 89.159 19.9881C89.159 19.8934 89.159 19.7869 89.1708 19.6685C89.1708 19.562 89.1945 19.4318 89.2063 19.3134L89.7035 16.2359H88.8867L89.1235 14.5906H89.9994L90.532 12.7559H92.3549L92.059 14.5906H93.8818L93.5622 16.2359H91.8341L91.3369 19.3134C91.3369 19.3134 91.3251 19.3963 91.3133 19.4436C91.3133 19.4791 91.3133 19.5265 91.3133 19.562C91.3133 19.9644 91.5618 20.1657 92.059 20.1657C92.2957 20.1657 92.5088 20.1301 92.6745 20.071C92.7692 20.0473 92.8402 20.0118 92.8994 19.9763V21.4677H92.8757Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M48.4656 30.0965C47.6962 30.0965 46.9978 30.2267 46.3705 30.4871C45.7431 30.7475 45.1986 31.1144 44.7488 31.5997C44.299 32.085 43.9439 32.6532 43.6954 33.3279C43.4468 34.0026 43.3284 34.7483 43.3284 35.565C43.3284 36.3108 43.435 36.9381 43.6362 37.4589C43.8374 37.9797 44.1215 38.4059 44.4766 38.7255C44.8317 39.045 45.246 39.2818 45.7313 39.4357C46.2166 39.5895 46.7374 39.6606 47.2937 39.6606C47.6488 39.6606 47.9684 39.6369 48.2644 39.6014C48.5484 39.5659 48.8088 39.5067 49.0219 39.4357C49.2705 39.3646 49.5072 39.2818 49.7203 39.1871L49.9097 41.803C49.6729 41.9095 49.4007 42.0042 49.0811 42.0871C48.8088 42.1581 48.4656 42.2173 48.0631 42.2765C47.6607 42.3357 47.1872 42.3712 46.6309 42.3712C44.3937 42.3712 42.7248 41.803 41.6239 40.6548C40.5231 39.5067 39.9668 37.9206 39.9668 35.8965C39.9668 34.6891 40.1562 33.5646 40.535 32.5348C40.9137 31.4932 41.4582 30.6054 42.1684 29.8361C42.8786 29.0785 43.7546 28.4748 44.7843 28.0369C45.8141 27.5989 46.9741 27.374 48.2762 27.374C48.8562 27.374 49.3652 27.4095 49.8268 27.4924C50.2884 27.5634 50.679 27.6463 50.9868 27.7291C51.3537 27.8357 51.6852 27.954 51.9692 28.0842L51.046 30.641C50.7974 30.5344 50.5607 30.4397 50.3358 30.3687C50.1109 30.2977 49.8386 30.2385 49.5072 30.1793C49.1876 30.1201 48.8325 30.0965 48.4419 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M56.668 42.3821C55.9578 42.3821 55.3068 42.2874 54.715 42.0862C54.1231 41.8849 53.626 41.589 53.1999 41.1984C52.7856 40.8078 52.4541 40.3107 52.2174 39.7188C51.9807 39.127 51.8623 38.4286 51.8623 37.6356C51.8623 36.6649 52.0043 35.7772 52.2884 34.9723C52.5725 34.1674 52.9868 33.4809 53.5076 32.9009C54.0284 32.3209 54.6558 31.8829 55.4015 31.5633C56.1472 31.2437 56.9639 31.0898 57.8754 31.0898C59.5799 31.0898 60.8346 31.5041 61.6631 32.3209C62.4799 33.1494 62.8941 34.3094 62.8941 35.8127C62.8941 36.7596 62.7521 37.6356 62.468 38.4405C62.1839 39.2454 61.7815 39.9319 61.2488 40.5237C60.7162 41.1037 60.0652 41.5654 59.2958 41.8968C58.5264 42.2282 57.6386 42.3939 56.6562 42.3939M55.0464 37.6237C55.0464 38.3221 55.1884 38.8784 55.4843 39.3045C55.7803 39.7188 56.2656 39.9319 56.9521 39.9319C57.3782 39.9319 57.757 39.8254 58.1003 39.6241C58.4435 39.4229 58.7395 39.1388 58.9762 38.7719C59.2129 38.4049 59.4023 37.9788 59.5207 37.4698C59.639 36.9727 59.7101 36.4282 59.7101 35.8364C59.7101 35.1143 59.568 34.5462 59.2721 34.1556C58.9762 33.7649 58.4672 33.5637 57.757 33.5637C57.3309 33.5637 56.9521 33.6703 56.6207 33.8715C56.2892 34.0727 56.0052 34.3568 55.7684 34.7119C55.5317 35.067 55.3541 35.4931 55.2358 36.0021C55.1174 36.4992 55.0464 37.0437 55.0464 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M68.1729 31.304L68.2913 32.8073C68.5162 32.4758 68.7885 32.1918 69.1317 31.9432C69.4158 31.7183 69.7946 31.5289 70.2444 31.3514C70.6942 31.1738 71.2268 31.0791 71.8542 31.0791C72.5999 31.0791 73.2036 31.233 73.6889 31.5526C74.1742 31.8722 74.5174 32.3101 74.7187 32.8901C74.8015 32.7954 74.9436 32.6416 75.1448 32.4522C75.346 32.2509 75.5946 32.0497 75.9142 31.8485C76.2338 31.6473 76.6125 31.4697 77.0505 31.3158C77.4884 31.162 77.9738 31.0909 78.5064 31.0909C79.4889 31.0909 80.2464 31.3632 80.7791 31.9195C81.3117 32.464 81.5721 33.2334 81.5721 34.204C81.5721 34.3579 81.5721 34.5118 81.5485 34.6538C81.5366 34.8077 81.5129 34.9616 81.4893 35.1273L80.3766 42.1583H77.1925L78.2578 35.4114C78.2697 35.3285 78.2815 35.2456 78.2934 35.1628C78.2934 35.0799 78.2934 35.0089 78.2934 34.9379C78.2934 34.4999 78.1868 34.1803 77.9738 33.9673C77.7607 33.766 77.4766 33.6595 77.1215 33.6595C76.7664 33.6595 76.4587 33.7542 76.1746 33.9318C75.8905 34.1211 75.6419 34.3224 75.4289 34.5591C75.1803 34.8195 74.9672 35.1273 74.766 35.4587L73.7125 42.1465H70.5285L71.6174 35.1865C71.6174 35.1865 71.6174 35.0799 71.6174 35.0444C71.6174 35.0089 71.6174 34.9616 71.6174 34.926C71.6174 34.4999 71.5109 34.1803 71.2978 33.9673C71.0848 33.7542 70.8007 33.6477 70.4456 33.6477C70.0905 33.6477 69.7709 33.7424 69.4868 33.9199C69.2027 34.1093 68.966 34.3105 68.7529 34.5473C68.5044 34.8077 68.2913 35.1154 68.0901 35.4469L67.0366 42.1346H63.8525L65.557 31.2922H68.1256L68.1729 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M86.9933 31.304L87.1116 32.8073C87.3365 32.4758 87.6088 32.1918 87.952 31.9432C88.2361 31.7183 88.6149 31.5289 89.0647 31.3514C89.5145 31.1738 90.0471 31.0791 90.6745 31.0791C91.4202 31.0791 92.0239 31.233 92.5092 31.5526C92.9945 31.8722 93.3378 32.3101 93.539 32.8901C93.6218 32.7954 93.7639 32.6416 93.9651 32.4522C94.1663 32.2509 94.4149 32.0497 94.7345 31.8485C95.0541 31.6473 95.4329 31.4697 95.8708 31.3158C96.3088 31.162 96.7941 31.0909 97.3267 31.0909C98.3092 31.0909 99.0667 31.3632 99.5994 31.9195C100.132 32.464 100.392 33.2334 100.392 34.204C100.392 34.3579 100.392 34.5118 100.369 34.6538C100.357 34.8077 100.333 34.9616 100.31 35.1273L99.1969 42.1583H96.0129L97.0782 35.4114C97.09 35.3285 97.1018 35.2456 97.1137 35.1628C97.1137 35.0799 97.1137 35.0089 97.1137 34.9379C97.1137 34.4999 97.0071 34.1803 96.7941 33.9673C96.581 33.766 96.2969 33.6595 95.9418 33.6595C95.5867 33.6595 95.279 33.7542 94.9949 33.9318C94.7108 34.1211 94.4622 34.3224 94.2492 34.5591C94.0006 34.8195 93.7875 35.1273 93.5863 35.4587L92.5329 42.1465H89.3488L90.4378 35.1865C90.4378 35.1865 90.4378 35.0799 90.4378 35.0444C90.4378 35.0089 90.4378 34.9616 90.4378 34.926C90.4378 34.4999 90.3312 34.1803 90.1182 33.9673C89.9051 33.7542 89.621 33.6477 89.2659 33.6477C88.9108 33.6477 88.5912 33.7424 88.3071 33.9199C88.0231 34.1093 87.7863 34.3105 87.5733 34.5473C87.3247 34.8077 87.1116 35.1154 86.9104 35.4469L85.8569 42.1346H82.6729L84.3773 31.2922H86.9459L86.9933 31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M108.193 31.0792C109.46 31.0792 110.395 31.3633 111.01 31.9433C111.626 32.5233 111.934 33.2453 111.934 34.1213C111.934 34.6421 111.815 35.1274 111.579 35.5772C111.342 36.027 110.987 36.4058 110.49 36.7372C109.992 37.0686 109.365 37.329 108.608 37.5066C107.85 37.696 106.939 37.7906 105.885 37.7906H105.471C105.329 37.7906 105.187 37.7906 105.033 37.767C105.033 37.8262 105.033 37.8735 105.033 37.9209C105.033 37.9682 105.033 38.0155 105.033 38.0511C105.033 38.6902 105.21 39.1637 105.554 39.4715C105.909 39.7792 106.453 39.9213 107.211 39.9213C107.625 39.9213 108.016 39.8857 108.383 39.8147C108.75 39.7437 109.069 39.6609 109.353 39.5662C109.685 39.4596 109.981 39.3294 110.241 39.1992L110.596 41.4837C110.277 41.6494 109.933 41.8033 109.543 41.9335C109.199 42.04 108.797 42.1466 108.323 42.2294C107.862 42.3123 107.317 42.3596 106.714 42.3596C105.021 42.3596 103.79 41.9453 103.009 41.1286C102.228 40.3 101.837 39.1992 101.837 37.7906C101.837 36.8911 101.979 36.027 102.275 35.2102C102.571 34.3935 102.997 33.6833 103.541 33.0678C104.086 32.4523 104.761 31.967 105.542 31.6119C106.335 31.2449 107.211 31.0674 108.181 31.0674M105.258 35.8021C106.382 35.8021 107.282 35.6837 107.945 35.447C108.608 35.2102 108.939 34.8315 108.939 34.3107C108.939 34.0384 108.844 33.8017 108.643 33.6123C108.442 33.4229 108.146 33.3282 107.743 33.3282C107.163 33.3282 106.643 33.5413 106.181 33.9792C105.719 34.4172 105.412 35.0209 105.258 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M117.036 31.304L117.178 32.8309C117.32 32.6534 117.509 32.464 117.746 32.2628C117.983 32.0616 118.267 31.8722 118.598 31.6946C118.93 31.5171 119.297 31.3632 119.711 31.2567C120.125 31.1383 120.575 31.0791 121.072 31.0791L120.516 33.8962C120.516 33.8962 120.445 33.8962 120.397 33.8726C120.362 33.8726 120.303 33.8726 120.22 33.8726C120.149 33.8726 120.054 33.8726 119.959 33.8726C119.51 33.8726 119.095 33.9554 118.74 34.1211C118.373 34.2869 118.066 34.4644 117.805 34.6538C117.509 34.8905 117.237 35.1391 117 35.4114L115.947 42.1583H112.763L114.467 31.3158H117.036V31.304Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M129.073 33.8136C128.907 33.7544 128.706 33.7071 128.481 33.6597C128.244 33.6124 127.996 33.5887 127.723 33.5887C127.202 33.5887 126.729 33.6834 126.303 33.861C125.877 34.0504 125.522 34.2989 125.226 34.6304C124.93 34.9618 124.705 35.3524 124.551 35.8022C124.397 36.252 124.314 36.761 124.314 37.3055C124.314 38.2406 124.539 38.9034 125.001 39.294C125.462 39.6846 126.09 39.8859 126.907 39.8859C127.179 39.8859 127.439 39.874 127.664 39.8385C127.901 39.803 128.09 39.7675 128.244 39.7202C128.422 39.661 128.587 39.6018 128.741 39.5308L128.942 41.8744C128.741 41.9691 128.493 42.052 128.22 42.123C127.984 42.194 127.7 42.2532 127.345 42.3006C126.989 42.3479 126.599 42.3716 126.137 42.3716C125.368 42.3716 124.681 42.2769 124.054 42.0875C123.427 41.8981 122.906 41.614 122.468 41.2353C122.03 40.8565 121.687 40.3593 121.45 39.7557C121.213 39.152 121.095 38.4299 121.095 37.5895C121.095 36.6544 121.237 35.7904 121.533 34.9973C121.829 34.2042 122.243 33.5177 122.799 32.9259C123.344 32.3459 124.018 31.8842 124.811 31.5528C125.605 31.2214 126.504 31.0557 127.487 31.0557C127.948 31.0557 128.362 31.0912 128.729 31.1622C129.096 31.2332 129.404 31.3042 129.665 31.3634C129.96 31.4581 130.233 31.5646 130.469 31.6712L129.605 34.0148C129.44 33.932 129.262 33.861 129.073 33.7899"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M137.441 31.0792C138.708 31.0792 139.643 31.3633 140.258 31.9433C140.874 32.5233 141.182 33.2453 141.182 34.1213C141.182 34.6421 141.063 35.1274 140.827 35.5772C140.59 36.027 140.235 36.4058 139.738 36.7372C139.24 37.0686 138.613 37.329 137.856 37.5066C137.098 37.696 136.187 37.7906 135.133 37.7906H134.719C134.577 37.7906 134.435 37.7906 134.281 37.767C134.281 37.8262 134.281 37.8735 134.281 37.9209C134.281 37.9682 134.281 38.0155 134.281 38.0511C134.281 38.6902 134.458 39.1637 134.802 39.4715C135.157 39.7792 135.701 39.9213 136.459 39.9213C136.873 39.9213 137.264 39.8857 137.631 39.8147C137.998 39.7437 138.329 39.6609 138.601 39.5662C138.933 39.4596 139.229 39.3294 139.489 39.1992L139.844 41.4837C139.525 41.6494 139.181 41.8033 138.791 41.9335C138.447 42.04 138.045 42.1466 137.571 42.2294C137.11 42.3123 136.565 42.3596 135.962 42.3596C134.269 42.3596 133.038 41.9453 132.257 41.1286C131.476 40.3 131.085 39.1992 131.085 37.7906C131.085 36.8911 131.227 36.027 131.523 35.2102C131.819 34.3935 132.245 33.6833 132.789 33.0678C133.334 32.4523 134.009 31.967 134.79 31.6119C135.583 31.2449 136.459 31.0674 137.429 31.0674M134.506 35.8021C135.63 35.8021 136.53 35.6837 137.193 35.447C137.856 35.2102 138.187 34.8315 138.187 34.3107C138.187 34.0384 138.092 33.8017 137.891 33.6123C137.69 33.4229 137.394 33.3282 136.991 33.3282C136.411 33.3282 135.891 33.5413 135.429 33.9792C134.967 34.4172 134.66 35.0209 134.506 35.8021Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M155.505 30.0965C154.735 30.0965 154.037 30.2267 153.41 30.4871C152.782 30.7475 152.238 31.1144 151.788 31.5997C151.338 32.085 150.983 32.6532 150.734 33.3279C150.486 34.0026 150.367 34.7483 150.367 35.565C150.367 36.3108 150.474 36.9381 150.675 37.4589C150.876 37.9797 151.161 38.4059 151.516 38.7255C151.871 39.045 152.285 39.2818 152.77 39.4357C153.256 39.5895 153.776 39.6606 154.333 39.6606C154.688 39.6606 155.007 39.6369 155.303 39.6014C155.587 39.5659 155.848 39.5067 156.061 39.4357C156.31 39.3646 156.546 39.2818 156.759 39.1871L156.949 41.803C156.712 41.9095 156.44 42.0042 156.12 42.0871C155.848 42.1581 155.505 42.2173 155.102 42.2765C154.7 42.3357 154.226 42.3712 153.67 42.3712C151.433 42.3712 149.764 41.803 148.663 40.6548C147.562 39.5067 147.006 37.9206 147.006 35.8965C147.006 34.6891 147.195 33.5646 147.574 32.5348C147.953 31.505 148.497 30.6054 149.207 29.8361C149.918 29.0785 150.794 28.4748 151.823 28.0369C152.853 27.5989 154.013 27.374 155.315 27.374C155.895 27.374 156.404 27.4095 156.866 27.4924C157.327 27.5634 157.718 27.6463 158.026 27.7291C158.393 27.8357 158.724 27.954 159.008 28.0842L158.085 30.641C157.836 30.5344 157.6 30.4397 157.375 30.3687C157.15 30.2977 156.878 30.2385 156.546 30.1793C156.227 30.1201 155.872 30.0965 155.481 30.0965"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M164.335 41.8628C164.145 41.9694 163.92 42.0641 163.672 42.1351C163.447 42.2061 163.187 42.2653 162.891 42.3126C162.583 42.36 162.263 42.3836 161.908 42.3836C161.032 42.3836 160.405 42.1469 160.026 41.6734C159.647 41.2 159.458 40.5963 159.458 39.8506C159.458 39.6967 159.458 39.5428 159.482 39.3889C159.494 39.2351 159.517 39.0812 159.541 38.9273L161.411 27.1143H164.595L162.784 38.6314C162.737 38.8326 162.725 39.022 162.725 39.1877C162.725 39.7085 162.95 39.969 163.4 39.969C163.506 39.969 163.625 39.969 163.731 39.9453C163.838 39.9334 163.944 39.9098 164.039 39.8861C164.145 39.8624 164.252 39.8269 164.347 39.7796L164.323 41.8628H164.335Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M170.798 42.3821C170.088 42.3821 169.437 42.2874 168.845 42.0862C168.253 41.8849 167.756 41.589 167.33 41.1984C166.915 40.8078 166.584 40.3107 166.347 39.7188C166.111 39.127 165.992 38.4286 165.992 37.6356C165.992 36.6649 166.134 35.7772 166.43 34.9723C166.714 34.1674 167.117 33.4809 167.649 32.9009C168.17 32.3209 168.797 31.8829 169.543 31.5633C170.289 31.2437 171.106 31.0898 172.017 31.0898C173.722 31.0898 174.976 31.5041 175.805 32.3209C176.633 33.1494 177.036 34.3094 177.036 35.8127C177.036 36.7596 176.894 37.6356 176.61 38.4405C176.326 39.2454 175.923 39.9319 175.391 40.5237C174.858 41.1037 174.207 41.5654 173.438 41.8968C172.668 42.2282 171.78 42.3939 170.798 42.3939M169.188 37.6237C169.188 38.3221 169.33 38.8784 169.626 39.3045C169.922 39.7188 170.407 39.9319 171.094 39.9319C171.52 39.9319 171.899 39.8254 172.242 39.6241C172.585 39.4229 172.881 39.1388 173.118 38.7719C173.355 38.4049 173.544 37.9788 173.662 37.4698C173.781 36.9727 173.852 36.4282 173.852 35.8364C173.852 35.1143 173.71 34.5462 173.414 34.1556C173.118 33.7649 172.609 33.5637 171.899 33.5637C171.473 33.5637 171.094 33.6703 170.762 33.8715C170.431 34.0727 170.147 34.3568 169.91 34.7119C169.673 35.067 169.496 35.4931 169.377 36.0021C169.259 36.4992 169.188 37.0437 169.188 37.6119"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.811 31.3037L181.746 38.0507C181.734 38.1335 181.722 38.2164 181.71 38.2992C181.71 38.3821 181.71 38.4531 181.71 38.5241C181.71 38.9621 181.817 39.2817 182.03 39.4947C182.243 39.696 182.527 39.8025 182.882 39.8025C183.237 39.8025 183.557 39.7078 183.876 39.5302C184.196 39.3409 184.48 39.1396 184.705 38.9029C184.977 38.6425 185.238 38.3466 185.486 38.0033L186.54 31.3155H189.724L188.019 42.158H185.451L185.332 40.6547C185.048 40.9862 184.717 41.2702 184.35 41.5188C184.018 41.7437 183.616 41.9331 183.143 42.1107C182.669 42.2882 182.125 42.3829 181.509 42.3829C180.527 42.3829 179.769 42.1106 179.236 41.5543C178.704 41.0098 178.443 40.2404 178.443 39.2698C178.443 39.116 178.443 38.9739 178.467 38.82C178.479 38.6662 178.503 38.5123 178.526 38.3466L179.639 31.3155H182.823L182.811 31.3037Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M197.643 42.1462L197.537 40.6429C197.454 40.7494 197.324 40.9033 197.158 41.0927C196.98 41.2821 196.756 41.4715 196.483 41.6609C196.199 41.8503 195.868 42.016 195.477 42.158C195.087 42.3 194.649 42.3711 194.152 42.3711C193.654 42.3711 193.216 42.2764 192.802 42.0988C192.388 41.9213 192.021 41.649 191.713 41.2821C191.405 40.9152 191.157 40.4654 190.979 39.9327C190.802 39.4001 190.707 38.7727 190.707 38.0625C190.707 37.1629 190.849 36.287 191.121 35.4347C191.394 34.5943 191.808 33.8486 192.364 33.1976C192.92 32.5466 193.607 32.0258 194.436 31.647C195.264 31.2682 196.223 31.067 197.312 31.067C197.584 31.067 197.845 31.0788 198.093 31.1025C198.342 31.1262 198.578 31.1617 198.815 31.209L198.851 30.6527L199.407 27.0898H202.591L200.2 42.1343H197.632L197.643 42.1462ZM198.389 33.7776C198.235 33.7421 198.081 33.6947 197.916 33.6592C197.762 33.6356 197.608 33.6 197.43 33.5764C197.265 33.5527 197.087 33.5409 196.909 33.5409C196.401 33.5409 195.963 33.6592 195.584 33.896C195.205 34.1327 194.897 34.4405 194.649 34.8192C194.4 35.198 194.211 35.636 194.092 36.1213C193.974 36.6066 193.903 37.1037 193.903 37.6127C193.903 38.0388 193.938 38.3939 194.021 38.678C194.092 38.9621 194.199 39.187 194.341 39.3527C194.483 39.5184 194.637 39.6486 194.814 39.7078C194.992 39.7788 195.181 39.8143 195.371 39.8143C195.667 39.8143 195.963 39.7315 196.223 39.5658C196.495 39.4 196.732 39.2107 196.933 38.9976C197.134 38.7845 197.312 38.5715 197.454 38.3584C197.596 38.1454 197.703 37.9915 197.75 37.8968L198.389 33.7776Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M107.98 57.7818H106.95L109.258 51.3545H110.383L112.691 57.7818H111.661L109.838 52.5263H109.791L107.968 57.7818H107.98ZM108.158 55.2606H111.496V56.0774H108.158V55.2606Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M168.429 53.4504H167.447C167.412 53.2374 167.34 53.0598 167.234 52.8941C167.127 52.7402 167.009 52.5982 166.855 52.4916C166.701 52.3851 166.536 52.3023 166.358 52.2431C166.18 52.1839 165.979 52.1602 165.778 52.1602C165.411 52.1602 165.08 52.2549 164.784 52.4443C164.488 52.6337 164.263 52.9059 164.097 53.261C163.932 53.6161 163.849 54.0659 163.849 54.5749C163.849 55.0839 163.932 55.5337 164.097 55.9006C164.263 56.2557 164.5 56.528 164.784 56.7174C165.08 56.9067 165.411 56.9896 165.766 56.9896C165.967 56.9896 166.157 56.9659 166.346 56.9067C166.536 56.8476 166.689 56.7647 166.843 56.6582C166.997 56.5516 167.116 56.4214 167.222 56.2557C167.329 56.1019 167.4 55.9125 167.435 55.7112H168.418C168.37 56.0308 168.264 56.3149 168.11 56.5872C167.956 56.8476 167.767 57.0843 167.542 57.2737C167.305 57.4631 167.045 57.617 166.749 57.7235C166.453 57.83 166.121 57.8774 165.766 57.8774C165.21 57.8774 164.713 57.7472 164.275 57.4749C163.837 57.2027 163.494 56.8357 163.245 56.3386C162.996 55.8414 162.866 55.2614 162.866 54.5749C162.866 53.8884 162.996 53.2965 163.245 52.8112C163.494 52.3141 163.837 51.9353 164.275 51.6749C164.713 51.4145 165.21 51.2725 165.754 51.2725C166.098 51.2725 166.417 51.3198 166.713 51.4145C167.009 51.5092 167.269 51.6512 167.506 51.8406C167.743 52.03 167.944 52.2549 168.098 52.5272C168.252 52.7994 168.358 53.1072 168.418 53.4504H168.429Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M171.542 57.8777C171.092 57.8777 170.702 57.7712 170.358 57.5699C170.015 57.3687 169.755 57.0728 169.577 56.7058C169.399 56.3389 169.293 55.9009 169.293 55.4038C169.293 54.9067 169.388 54.4687 169.577 54.0899C169.766 53.7111 170.027 53.4271 170.358 53.214C170.69 53.0009 171.092 52.9062 171.542 52.9062C171.992 52.9062 172.382 53.0128 172.726 53.214C173.057 53.4152 173.329 53.7111 173.507 54.0899C173.684 54.4687 173.791 54.9067 173.791 55.4038C173.791 55.9009 173.696 56.3389 173.507 56.7058C173.317 57.0728 173.057 57.3687 172.726 57.5699C172.394 57.7712 171.992 57.8777 171.542 57.8777ZM171.542 57.0846C171.838 57.0846 172.075 57.0018 172.276 56.8479C172.477 56.694 172.607 56.4928 172.702 56.2324C172.797 55.972 172.844 55.6879 172.844 55.3801C172.844 55.0724 172.797 54.7883 172.702 54.5279C172.607 54.2675 172.465 54.0662 172.276 53.9005C172.086 53.7467 171.838 53.6638 171.542 53.6638C171.246 53.6638 170.997 53.7467 170.808 53.9005C170.619 54.0544 170.477 54.2675 170.382 54.5279C170.287 54.7883 170.24 55.0724 170.24 55.3801C170.24 55.6879 170.287 55.972 170.382 56.2324C170.477 56.4928 170.619 56.694 170.808 56.8479C170.997 57.0018 171.246 57.0846 171.542 57.0846Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M174.834 57.7831V52.9656H175.734V53.7468H175.793C175.887 53.4864 176.053 53.2733 176.29 53.1194C176.515 52.9656 176.787 52.8945 177.107 52.8945C177.426 52.8945 177.698 52.9656 177.923 53.1194C178.136 53.2733 178.302 53.4745 178.409 53.7349H178.456C178.574 53.4745 178.752 53.2733 179.001 53.1194C179.249 52.9656 179.545 52.8945 179.9 52.8945C180.338 52.8945 180.693 53.0366 180.977 53.3088C181.249 53.5811 181.392 53.9953 181.392 54.5517V57.7831H180.456V54.6345C180.456 54.3031 180.362 54.0664 180.184 53.9243C180.007 53.7823 179.794 53.6994 179.545 53.6994C179.237 53.6994 179.001 53.7941 178.835 53.9835C178.669 54.1729 178.586 54.4096 178.586 54.7056V57.7831H177.651V54.5753C177.651 54.3149 177.568 54.1019 177.403 53.948C177.237 53.7941 177.024 53.7113 176.763 53.7113C176.586 53.7113 176.42 53.7586 176.266 53.8533C176.112 53.948 175.994 54.0782 175.911 54.2439C175.816 54.4096 175.769 54.599 175.769 54.8239V57.7949H174.834V57.7831Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M182.646 59.594V52.9654H183.557V53.7467H183.64C183.699 53.652 183.77 53.5336 183.877 53.4034C183.983 53.2732 184.125 53.1548 184.303 53.0601C184.48 52.9654 184.729 52.9062 185.025 52.9062C185.415 52.9062 185.759 53.0009 186.066 53.2022C186.374 53.4034 186.611 53.6875 186.788 54.0544C186.966 54.4214 187.049 54.8711 187.049 55.392C187.049 55.9128 186.966 56.3626 186.788 56.7295C186.611 57.0964 186.374 57.3924 186.078 57.5818C185.77 57.783 185.427 57.8777 185.037 57.8777C184.741 57.8777 184.504 57.8303 184.314 57.7356C184.125 57.6409 183.983 57.5226 183.877 57.3924C183.77 57.2622 183.687 57.1438 183.64 57.0373H183.581V59.594H182.646ZM183.569 55.3801C183.569 55.7234 183.616 56.0193 183.711 56.2679C183.806 56.5283 183.948 56.7177 184.137 56.8716C184.326 57.0136 184.551 57.0846 184.823 57.0846C185.096 57.0846 185.332 57.0136 185.522 56.8597C185.711 56.7058 185.853 56.5046 185.948 56.2442C186.043 55.9838 186.09 55.6997 186.09 55.3801C186.09 55.0605 186.043 54.7765 185.948 54.5279C185.853 54.2793 185.711 54.0781 185.522 53.9242C185.332 53.7822 185.096 53.6993 184.812 53.6993C184.528 53.6993 184.314 53.7703 184.125 53.9124C183.936 54.0544 183.794 54.2438 183.699 54.5042C183.604 54.7528 183.557 55.0487 183.557 55.3801H183.569Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M189.499 57.8895C189.191 57.8895 188.919 57.8303 188.67 57.7238C188.421 57.6054 188.232 57.4397 188.09 57.2267C187.948 57.0136 187.877 56.7414 187.877 56.4218C187.877 56.1495 187.924 55.9246 188.031 55.7471C188.137 55.5695 188.279 55.4275 188.457 55.3328C188.634 55.2263 188.836 55.1552 189.049 55.096C189.274 55.0487 189.499 55.0014 189.723 54.9777C190.008 54.9422 190.244 54.9185 190.422 54.8948C190.599 54.8711 190.73 54.8356 190.812 54.7883C190.895 54.7409 190.931 54.6581 190.931 54.5397V54.516C190.931 54.2438 190.86 54.0307 190.694 53.8769C190.54 53.723 190.315 53.652 190.008 53.652C189.7 53.652 189.439 53.723 189.262 53.865C189.084 54.0071 188.954 54.1609 188.883 54.3267L188.007 54.1254C188.114 53.8295 188.268 53.5928 188.469 53.4152C188.67 53.2377 188.907 53.1075 189.167 53.0246C189.428 52.9418 189.712 52.9062 189.996 52.9062C190.185 52.9062 190.386 52.9299 190.611 52.9773C190.836 53.0246 191.026 53.1075 191.215 53.2258C191.404 53.3442 191.558 53.5099 191.677 53.7348C191.795 53.9597 191.854 54.2438 191.854 54.5871V57.783H190.943V57.1201H190.907C190.848 57.2385 190.753 57.3569 190.635 57.4752C190.517 57.5936 190.363 57.6883 190.173 57.7711C189.984 57.854 189.759 57.8895 189.487 57.8895H189.499ZM189.7 57.132C189.96 57.132 190.185 57.0846 190.363 56.9781C190.552 56.8716 190.694 56.7414 190.789 56.5756C190.883 56.4099 190.931 56.2324 190.931 56.043V55.4275C190.931 55.4275 190.836 55.4867 190.741 55.5222C190.647 55.5458 190.54 55.5695 190.422 55.5932C190.303 55.6169 190.185 55.6287 190.067 55.6524C189.948 55.676 189.854 55.676 189.783 55.6879C189.605 55.7116 189.439 55.7471 189.286 55.8062C189.132 55.8654 189.013 55.9365 188.93 56.043C188.836 56.1495 188.8 56.2797 188.8 56.4454C188.8 56.6822 188.883 56.8479 189.061 56.9663C189.238 57.0846 189.451 57.1438 189.712 57.1438L189.7 57.132Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M194.069 54.9186V57.7831H193.134V52.9656H194.033V53.7468H194.093C194.199 53.4864 194.377 53.2851 194.613 53.1313C194.85 52.9774 195.146 52.8945 195.513 52.8945C195.844 52.8945 196.128 52.9655 196.377 53.0958C196.626 53.226 196.815 53.439 196.945 53.7113C197.087 53.9835 197.146 54.3149 197.146 54.7174V57.7831H196.211V54.8358C196.211 54.4925 196.117 54.2084 195.939 54.019C195.762 53.8296 195.501 53.7231 195.193 53.7231C194.98 53.7231 194.779 53.7704 194.613 53.8651C194.448 53.9598 194.317 54.1019 194.211 54.2794C194.104 54.457 194.069 54.6819 194.069 54.9305V54.9186Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M198.826 59.5817C198.684 59.5817 198.554 59.5817 198.447 59.5462C198.341 59.5107 198.246 59.4988 198.187 59.4752L198.412 58.7058C198.672 58.7768 198.885 58.7768 199.063 58.7176C199.24 58.6584 199.382 58.469 199.501 58.1613L199.619 57.8417L197.855 52.9531H198.862L200.081 56.6935H200.128L201.347 52.9531H202.365L200.377 58.4217C200.282 58.6703 200.164 58.8833 200.022 59.049C199.88 59.2148 199.714 59.345 199.513 59.4397C199.311 59.5343 199.086 59.5699 198.826 59.5699V59.5817Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M140.957 54.8821C140.957 53.7813 140.484 52.7988 138.886 52.7988C138.069 52.7988 137.406 53.0356 137.051 53.2368L137.312 54.1245C137.643 53.9233 138.152 53.7576 138.649 53.7576C139.466 53.7576 139.596 54.2192 139.596 54.5152V54.5862C137.821 54.5862 136.708 55.1899 136.708 56.4445C136.708 57.2021 137.276 57.9241 138.27 57.9241C138.874 57.9241 139.383 57.6756 139.691 57.2968H139.726C139.726 57.2968 139.928 58.1372 141.04 57.8176C140.981 57.4625 140.957 57.0956 140.957 56.6339V54.8939V54.8821ZM139.632 56.0539C139.632 56.1486 139.632 56.2315 139.596 56.3143C139.49 56.6576 139.146 56.9417 138.708 56.9417C138.341 56.9417 138.046 56.7286 138.046 56.2907C138.046 55.616 138.791 55.4384 139.632 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M113.852 51.296C113.852 51.296 115.012 56.0307 115.189 56.7883C115.402 57.6879 115.793 58.0193 116.917 57.7944L117.639 54.8589C117.817 54.1368 117.947 53.616 118.065 52.8703H118.089C118.172 53.616 118.29 54.1368 118.444 54.8589C118.444 54.8589 118.74 56.1964 118.894 56.8948C119.048 57.5932 119.462 58.0311 120.563 57.7944L122.279 51.2842H120.894L120.303 54.1013C120.149 54.9181 120.007 55.5572 119.888 56.303H119.865C119.77 55.5691 119.64 54.9536 119.474 54.1487L118.858 51.2842H117.414L116.763 54.0776C116.574 54.9299 116.408 55.6164 116.29 56.3385H116.266C116.148 55.6638 116.006 54.7997 115.84 53.9711C115.84 53.9711 115.45 51.9707 115.319 51.2842"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.138 54.8821C126.138 53.7813 125.664 52.7988 124.067 52.7988C123.25 52.7988 122.587 53.0356 122.244 53.2368L122.504 54.1245C122.824 53.9233 123.344 53.7576 123.842 53.7576C124.658 53.7576 124.789 54.2192 124.789 54.5152V54.5862C123.013 54.5862 121.9 55.1899 121.9 56.4445C121.9 57.2021 122.469 57.9241 123.463 57.9241C124.078 57.9241 124.587 57.6756 124.883 57.2968H124.919C124.919 57.2968 125.12 58.1372 126.233 57.8176C126.173 57.4625 126.162 57.0956 126.162 56.6339V54.8939L126.138 54.8821ZM124.812 56.0539C124.812 56.1486 124.812 56.2315 124.777 56.3143C124.67 56.6576 124.327 56.9417 123.877 56.9417C123.51 56.9417 123.214 56.7286 123.214 56.2907C123.214 55.616 123.96 55.4384 124.8 55.4384"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M126.859 51.2959V57.7943H128.173V56.4094V51.2959H126.859Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M145.005 51.2959V56.0898C145.005 56.7526 145.135 57.2143 145.395 57.4983C145.632 57.7469 146.011 57.9126 146.473 57.9126C146.863 57.9126 147.254 57.8416 147.431 57.7706V56.7408C147.278 56.7763 147.124 56.8 146.911 56.8C146.461 56.8 146.307 56.5159 146.307 55.9241V54.0894H147.455V52.8465H146.307V51.3077"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M141.596 52.9062V57.7948H142.957V55.2972C142.957 55.167 142.957 55.0487 142.981 54.9421C143.087 54.4095 143.478 54.0781 144.058 54.0781C144.223 54.0781 144.33 54.0899 144.448 54.1136V52.8352C144.342 52.8115 144.283 52.8115 144.152 52.8115C143.643 52.8115 143.063 53.1311 142.815 53.8413H142.779V52.9181"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M128.943 52.9055V57.794H130.269V54.9296C130.269 54.7994 130.281 54.6573 130.328 54.5389C130.435 54.243 130.707 53.9116 131.133 53.9116C131.666 53.9116 131.926 54.3614 131.926 55.0124V57.794H133.252V54.894C133.252 54.7638 133.264 54.61 133.311 54.5034C133.418 54.172 133.714 53.9116 134.116 53.9116C134.66 53.9116 134.921 54.3496 134.921 55.1189V57.794H136.247V54.9177C136.247 53.4026 135.477 52.7989 134.601 52.7989C134.223 52.7989 133.915 52.8936 133.631 53.0593C133.394 53.2014 133.193 53.4026 133.015 53.663H132.992C132.778 53.1422 132.293 52.7871 131.642 52.7871C130.814 52.7871 130.435 53.2014 130.222 53.5565H130.198V52.8936"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 52.6929C154.877 52.6929 155.102 52.5627 155.126 52.3852L155.386 49.4496C155.386 49.1537 155.043 48.917 154.617 48.917C154.191 48.917 153.848 49.1537 153.848 49.4496L154.108 52.3852C154.132 52.5627 154.357 52.6929 154.617 52.6929Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 53.6044C153.161 53.3795 153.149 53.1191 153.019 53.0126L150.604 51.3199C150.356 51.1779 149.977 51.3436 149.764 51.7224C149.551 52.0893 149.598 52.5036 149.835 52.6456L152.51 53.8885C152.676 53.9477 152.901 53.8293 153.043 53.6044"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 53.6039C156.357 53.8288 156.57 53.9471 156.748 53.888L159.423 52.6451C159.671 52.5031 159.707 52.0888 159.494 51.7218C159.281 51.3549 158.902 51.1773 158.653 51.3194L156.239 53.012C156.108 53.1304 156.096 53.379 156.227 53.6157"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M154.617 56.3496C154.877 56.3496 155.102 56.4917 155.126 56.6574L155.386 59.5929C155.386 59.8888 155.043 60.1137 154.617 60.1137C154.191 60.1137 153.848 59.877 153.848 59.5929L154.108 56.6574C154.132 56.4798 154.357 56.3496 154.617 56.3496Z"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M156.215 55.4383C156.357 55.2134 156.57 55.0832 156.748 55.1542L159.423 56.397C159.671 56.5391 159.707 56.9534 159.494 57.3203C159.281 57.6873 158.902 57.8648 158.653 57.7228L156.239 56.0301C156.108 55.9117 156.096 55.6632 156.227 55.4383"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M153.031 55.4391C153.161 55.664 153.149 55.9244 153.019 56.031L150.604 57.7236C150.356 57.8657 149.977 57.7 149.764 57.333C149.551 56.9661 149.598 56.5518 149.835 56.4098L152.51 55.1669C152.676 55.0959 152.901 55.2261 153.043 55.451"
                                          fill="white"
                                        ></path>
                                        <path
                                          d="M160.191 57.4636H160.227C160.227 57.4636 160.286 57.4755 160.298 57.511C160.298 57.5465 160.31 57.582 160.322 57.5938H160.404C160.404 57.5938 160.393 57.5583 160.381 57.511C160.381 57.4636 160.345 57.4399 160.322 57.4399C160.322 57.4399 160.393 57.3926 160.393 57.3571C160.393 57.3216 160.381 57.2979 160.369 57.2861C160.345 57.2742 160.31 57.2624 160.251 57.2624C160.191 57.2624 160.156 57.2624 160.12 57.2742V57.5938H160.191V57.4636ZM160.191 57.3216H160.227C160.227 57.3216 160.298 57.3334 160.298 57.3689C160.298 57.4044 160.262 57.4163 160.227 57.4163H160.191V57.3216ZM160.239 57.0967C160.049 57.0967 159.907 57.2387 159.907 57.4281C159.907 57.6175 160.061 57.7595 160.239 57.7595C160.416 57.7595 160.57 57.6175 160.57 57.4281C160.57 57.2387 160.428 57.0967 160.239 57.0967ZM160.239 57.1677C160.381 57.1677 160.487 57.2861 160.487 57.4281C160.487 57.5701 160.381 57.6885 160.239 57.6885C160.097 57.6885 159.99 57.5701 159.99 57.4281C159.99 57.2861 160.097 57.1677 160.239 57.1677Z"
                                          fill="white"
                                        ></path>
                                      </g>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 3"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="660"
                                      height="152"
                                      sizes="151px"
                                      srcSet="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png?scale-down-to=512 512w,https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png 660w"
                                      src="https://framerusercontent.com/images/QjDTJj6NJry8tSP1b4N72bRnp5Q.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 10"
                                  style={{ opacity: 0.9 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="308"
                                      height="320"
                                      src="https://framerusercontent.com/images/AxvJApQVT6VUdQhVUf61Fwv6IQ.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 833"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="608"
                                      height="192"
                                      sizes="152px"
                                      srcSet="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png?scale-down-to=512 512w,https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png 608w"
                                      src="https://framerusercontent.com/images/YPp97pLbKp9gZUS4zDuwweu8xfI.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                              <div
                                className="flex-none flex flex-col gap-6 w-[221px] h-[100px] p-11 relative overflow-visible justify-center items-center"
                                data-framer-name="Logo"
                                style={{ opacity: 1 }}
                              >
                                <div
                                  className="aspect-[8] h-[18px] flex-none w-36 relative"
                                  data-framer-name="image 865"
                                  style={{ opacity: 0.8 }}
                                >
                                  <div
                                    data-framer-background-image-wrapper="true"
                                    style={{
                                      position: "absolute",
                                      borderRadius: "inherit",
                                      inset: "0px",
                                    }}
                                  >
                                    <img
                                      decoding="auto"
                                      width="612"
                                      height="160"
                                      sizes="139px"
                                      srcSet="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png?scale-down-to=512 512w,https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png 612w"
                                      src="https://framerusercontent.com/images/zazlfUceWTdT8fgjhDC54BUak.png"
                                      alt=""
                                      style={{
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "inherit",
                                        objectPosition: "center center",
                                        objectFit: "fill",
                                      }}
                                    ></img>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative h-[240vh]">
          <div
            className="absolute inset-0 opacity-10 z-1"
            style={{
              backgroundImage: "url('/dot.svg')",
              backgroundRepeat: "repeat",
              backgroundSize: "32px 32px",
              backgroundPosition: "center",
            }}
          />
          <section className="cards h-max py-16 flex-col lg:flex-row px-8 relative flex justify-center items-center w-full lg:h-dvh lg:p-8 text-white overflow-hidden z-1">
            <div className="cards-header relative top-0 left-0 transform-none mb-16 lg:absolute lg:top-1/5 lg:left-1/2 lg:-translate-1/2 lg:mb-0">
              <h1
                className="opacity-100 text-[2rem] sm:text-[3rem] lg:text-[4rem] font-medium leading-none relative text-center translate-y-10 lg:opacity-0"
                style={{ willChange: "transform, opacity" }}
              >
                ¿En qué punto de tu camino te encuentras?
              </h1>
            </div>

            <div
              className="card-container w-full flex-col gap-8 relative lg:w-3/4 flex lg:flex-row lg:gap-0 perspective-[1000px] translate-y-10"
              style={{ willChange: "width" }}
            >
              <div
                className="card transform-none w-full max-w-[400px] mx-auto rounded-[20px] relative flex-1 aspect-5/7 transform-3d origin-top lg:rounded-l-[20px] lg:rounded-r-none lg:rounded-y-none lg:w-auto lg:max-w-none lg:mx-0 lg:rounded"
                id="card-1"
              >
                <div className="z-2 absolute w-full h-full backface-hidden rounded-[inherit] overflow-hidden">
                  <img src="/fila-1-columna-1.jpg" alt="" />
                </div>
                <div className="absolute w-full h-full backface-hidden rounded-[inherit] overflow-hidden flex justify-center items-center text-center rotate-y-180 p-8 bg-[#b2b2b2] text-[#0f0f0f]">
                  <span className="absolute top-8 left-8 opacity-40">
                    ( 01 )
                  </span>
                  <p className="absolute left-8 top-1/4 text-[2rem] font-medium leading-none text-left me-8">
                    De cero a uno
                  </p>
                  <p className="absolute bottom-8 left-8 opacity-40 text-left leading-[130%] text-sm tracking-normal me-8">
                    Si estás gestionando una nueva unidad de negocio, o una
                    nueva empresa completamente nueva, o incursionando en un
                    nuevo mercado
                  </p>
                </div>
                <div className="absolute origin-center opacity-20 mix-blend-overlay z-1 inset-0 flex-none">
                  <div
                    className="absolute inset-0 bg-repeat bg-top-left bg-size-[128px] rounded-[20px]"
                    style={{ backgroundImage: "url('/sin-canal.png')" }}
                  ></div>
                </div>
              </div>
              <div
                className="card transform-none w-full max-w-[400px] mx-auto rounded-[20px] relative flex-1 aspect-5/7 transform-3d origin-top lg:w-auto lg:max-w-none lg:mx-0 lg:rounded-none"
                id="card-2"
              >
                <div className="z-2 absolute w-full h-full backface-hidden rounded-[inherit] overflow-hidden">
                  <img src="/fila-1-columna-2.jpg" alt="" />
                </div>
                <div className="absolute w-full h-full backface-hidden rounded-[inherit] overflow-hidden flex justify-center items-center text-center rotate-y-180 p-8 bg-[#c32017]">
                  <span className="absolute top-8 left-8 opacity-40">
                    ( 02 )
                  </span>
                  <p className="absolute left-8 top-1/4 text-[2rem] font-medium leading-none text-left me-8">
                    Escalado de uno a N
                  </p>
                  <p className="absolute bottom-8 left-8 opacity-40 text-left leading-[130%] text-sm tracking-normal me-8">
                    Si has logrado el ajuste producto/mercado y estás buscando
                    llevar tu negocio a nuevas alturas
                  </p>
                </div>
                <div className="absolute origin-center opacity-20 mix-blend-overlay z-1 inset-0 flex-none">
                  <div
                    className="absolute inset-0 bg-repeat bg-top-left bg-size-[128px] rounded-[20px]"
                    style={{ backgroundImage: "url('/sin-canal.png')" }}
                  ></div>
                </div>
              </div>
              <div
                className="card transform-none w-full max-w-[400px] mx-auto rounded-[20px] relative flex-1 aspect-5/7 transform-3d origin-top rounded-x-[20px] lg:rounded-y-none lg:rounded-s-none lg:w-auto lg:mx-0 lg:max-w-none"
                id="card-3"
              >
                <div className="z-2 absolute w-full h-full backface-hidden rounded-[inherit] overflow-hidden">
                  <img src="/fila-1-columna-3.jpg" alt="" />
                </div>
                <div className="absolute w-full h-full backface-hidden rounded-[inherit] overflow-hidden flex justify-center items-center text-center rotate-y-180 p-8 bg-[#2f2f2f]">
                  <span className="absolute top-8 left-8 opacity-40">
                    ( 03 )
                  </span>
                  <p className="absolute left-8 top-1/4 text-[2rem] font-medium leading-none text-left me-8">
                    Necesita soluciones rápidas
                  </p>
                  <p className="absolute bottom-8 left-8 opacity-40 text-left leading-[130%] text-sm tracking-normal me-8">
                    Si sabes exactamente lo que quieres y necesitas un equipo
                    que pueda intervenir y ayudarte rápidamente con ello.
                  </p>
                </div>
                <div className="absolute origin-center opacity-20 mix-blend-overlay z-1 inset-0 flex-none">
                  <div
                    className="absolute inset-0 bg-repeat bg-top-left bg-size-[128px] rounded-[20px]"
                    style={{ backgroundImage: "url('/sin-canal.png')" }}
                  ></div>
                </div>
              </div>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}
