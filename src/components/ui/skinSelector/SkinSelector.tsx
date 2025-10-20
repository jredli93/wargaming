import { useEffect, useRef, useState } from 'react';
// @ts-expect-error reactSlick
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import type { Commander } from '../../App';

type Props = {
  items: Commander[];
  selectedIndex: number;
  onSelect: (index: number) => void;

  appliedIndex: number | null;
  onApply: (index: number) => void;
};

const VISIBLE_DESKTOP = 4;
const VISIBLE_MOBILE = 3;

export default function SkinSelector({
  items,
  selectedIndex,
  onSelect,
  appliedIndex,
  onApply,
}: Props) {
  const sliderRef = useRef<Slider | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [active, setActive] = useState(selectedIndex);
  const [firstVisible, setFirstVisible] = useState(0);
  const pendingTarget = useRef<number | null>(null);

  useEffect(() => setActive(selectedIndex), [selectedIndex]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const visibleCount = isMobile ? VISIBLE_MOBILE : VISIBLE_DESKTOP;
  const maxFirst = Math.max(0, items.length - visibleCount);
  const clamp = (n: number, min: number, max: number) =>
    Math.min(Math.max(n, min), max);

  const jumpTo = (index: number) => {
    const targetFirst = clamp(index - 1, 0, maxFirst);
    pendingTarget.current = index;
    setFirstVisible(targetFirst);
    sliderRef.current?.slickGoTo(targetFirst);
    onSelect(index);
  };

  const settings = {
    vertical: !isMobile,
    verticalSwiping: !isMobile,
    slidesToShow: visibleCount,
    slidesToScroll: 1,
    infinite: false,
    swipeToSlide: true,
    arrows: false,
    dots: false,
    speed: 450,
    cssEase: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
    afterChange: (newFirst: number) => {
      setFirstVisible(newFirst);

      if (pendingTarget.current !== null) {
        setActive(pendingTarget.current);
        pendingTarget.current = null;
      } else {
        const secondVisible = clamp(newFirst + 1, 0, items.length - 1);
        setActive(secondVisible);
        onSelect(secondVisible);
      }
    },
  } as const;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isMobile) return;

      const target = e.target as HTMLElement | null;
      const tag = (target?.tagName || '').toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        (target as HTMLElement)?.isContentEditable
      )
        return;

      if (e.key === 'Enter') {
        e.preventDefault();
        onApply(active);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobile, active, onApply]);

  return (
    <aside
      className={
        isMobile ? 'w-full overflow-hidden py-4' : 'w-[120px] h-[600px]'
      }
    >
      <Slider ref={sliderRef} {...settings}>
        {items.map((c, index) => {
          const isActive = index === active;
          const isFirstEdge = index === firstVisible;
          const isLastEdge = index === firstVisible + visibleCount - 1;
          const edgeFade = (isFirstEdge || isLastEdge) && !isActive;
          const isApplied = appliedIndex === index;

          return (
            <div
              key={c.id}
              className={
                isMobile ? 'px-2' : 'px-3 py-3 transition-opacity duration-300'
              }
            >
              <button
                type="button"
                onClick={() => jumpTo(index)}
                className={[
                  'relative overflow-hidden border border-white/40',
                  isMobile ? 'w-[100px] aspect-square' : 'w-full aspect-[1/1]',
                  'transition-opacity duration-300',
                  edgeFade ? 'opacity-50' : 'opacity-100',
                  isActive
                    ? 'ring-2 ring-white/90 shadow-[0_0_0_6px_rgba(255,255,255,0.25)]'
                    : '',
                ].join(' ')}
                aria-pressed={isActive}
                aria-label={`${c.name}${isApplied ? ' (applied)' : ''}`}
              >
                <img
                  src={c.thumb}
                  alt={c.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  draggable={false}
                />
                <div className="absolute inset-0 pointer-events-none ring-1 ring-white/30 rounded-[6px]" />
                {isApplied && (
                  <div
                    className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-white text-lightGray text-xs
                               flex items-center justify-center shadow-md"
                    aria-hidden="true"
                    title="Applied"
                  >
                    ✓
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </Slider>
    </aside>
  );
}
