import { useEffect, useState } from 'react';
import InfoBox from './infoBox/InfoBox';
import type { Commander } from '../../App';

type SkinInfoProps = {
  commander: Commander;
  index: number;
  total: number;
  appliedIndex: number | null;
  onApply: (index: number) => void;
};

function SkinInfo({
  commander,
  index,
  total,
  appliedIndex,
  onApply,
}: SkinInfoProps) {
  const [showBio, setShowBio] = useState(false);
  const inStock = commander.inStock !== false;
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleToggleBio = () => setShowBio(!showBio);

  const isAppliedHere = appliedIndex === index;
  const isCommanderRow = index === 0;

  return (
    <div className="w-full md:w-[50%] relative">
      <div className="mx-auto w-full max-w-5xl md:py-12 md:pl-12">
        {showBio ? (
          <div className="text-white">
            <h2 className="text-3xl font-semibold mb-4 uppercase">
              {isCommanderRow ? 'Commander Bio' : 'Guise Bio'}
            </h2>
            <p className="text-textGray leading-relaxed">
              {isCommanderRow
                ? 'This commander is known for his strategic brilliance and unmatched leadership on the battlefield. His unique skills inspire allied fleets and bring balance between offense and defense.'
                : 'This guise represents a distinctive identity that changes both appearance and sound effects in battle, emphasizing the commander’s reputation and prestige.'}
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-start">
              <div className="flex items-center space-x-1">
                <span className="bg-white text-xs px-1.5 py-0.5 text-black">
                  {index + 1}/{total}
                </span>
                <span className="text-textGray font-semibold text-xs">
                  {inStock ? 'IN STOCK' : 'OUT OF STOCK'}
                </span>
              </div>
            </div>

            <div className="flex-1 mt-2">
              <h1 className="uppercase text-white font-semibold text-5xl">
                {commander.name}
              </h1>

              {/* Only for guise rows (index !== 0) */}
              {!isCommanderRow && (
                <div>
                  <div className="flex items-center">
                    <img src="/svg/guise_national_c.svg" />
                    <span className="text-white uppercase font-semibold text-sm">
                      General Guise
                    </span>
                  </div>

                  {/* ✅ Unified applied state for both desktop and mobile */}
                  <div className="p-4 mt-2 bg-lightGray/40">
                    {isAppliedHere ? (
                      <p className="text-textGray">
                        This guise is currently applied.
                      </p>
                    ) : isMobile ? (
                      <button
                        className="underline text-white font-semibold"
                        onClick={() => onApply(index)}
                      >
                        Apply guise
                      </button>
                    ) : (
                      <>
                        <p className="font-semibold text-white text-xl">
                          Press enter to apply guise
                        </p>
                        <p className="text-textGray">
                          This guise can be applied to the Commander
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="relative mt-4">
              <span className="px-2 py-1 text-sm text-white bg-lightGray">
                {isCommanderRow
                  ? 'TYPES OF GUISES'
                  : 'VISUAL AND SOUND EFFECTS'}
              </span>
              <hr className="bg-lightGray absolute bottom-[-2px] text-lightGray w-full h-[2px]" />
            </div>

            {isCommanderRow && (
              <p className="text-textGray mt-2">
                You can select a guise that applies bonus to battle earnings,
                changes your Commander&apos;s appearance, and/or applies special
                effects.
              </p>
            )}

            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {isCommanderRow ? (
                <>
                  <InfoBox
                    imgSrc="/svg/guise_national_c.svg"
                    title="National Guise"
                    description="Guise can only be applied to Commanders from specific nations."
                  />
                  <InfoBox
                    imgSrc="/svg/guise_personal_c.svg"
                    title="General Guise"
                    description="Guise can be applied to all Commanders."
                  />
                </>
              ) : (
                <>
                  <InfoBox
                    imgSrc="/assets/horn.png"
                    title="SIGNAL FLARE"
                    description="Use the horn to launch a singular flare in battle"
                  />
                  <InfoBox
                    imgSrc="/assets/legendary.png"
                    title="LEGENDARY SKILL EFFECT"
                    description="Add a visual effect for legendary skill activation in battle"
                  />
                  <InfoBox
                    imgSrc="/assets/tracer.png"
                    title="TINTED TRACERS"
                    description="Add tinted shell tracers"
                  />
                  <InfoBox
                    imgSrc="/assets/voiceover.png"
                    title="VOICEOVER"
                    description="Add unique voiceover"
                  />
                </>
              )}
            </div>
          </>
        )}

        <button
          onClick={handleToggleBio}
          className="relative mt-16 md:mt-auto uppercase text-lg font-semibold md:absolute text-white right-0 bottom-10 hover:underline"
        >
          {showBio
            ? 'Hide Bio'
            : isCommanderRow
            ? 'Show Commander Bio'
            : 'Show Guise Bio'}
        </button>
      </div>
    </div>
  );
}

export default SkinInfo;
