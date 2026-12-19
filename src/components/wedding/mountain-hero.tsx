import { WEDDING } from '@/data/wedding';

// Silhouettes traced 1:1 from the printed invitation (x 0–1440). The flat
// foothills beyond that range only fill the sides on wide screens.
const BACK_PEAK =
  'M-1000 820 L-600 790 L-250 740 L0 694 L97 634 L135 639 L190 629 L222 612 L249 618 L298 585 L336 574 L352 547 L384 520 L406 477 L439 455 L466 423 L477 425 L482 401 L498 374 L506 369 L511 342 L514 325 L538 312 L569 317 L585 323 L612 331 L655 369 L699 390 L764 412 L818 434 L872 455 L937 472 L1002 488 L1067 515 L1132 531 L1197 553 L1262 585 L1327 612 L1392 639 L1440 656 L1700 720 L2100 780 L2440 800 L2440 1300 L-1000 1300 Z';
const FRONT_RIDGE =
  'M-1000 1060 L-500 1020 L-200 980 L0 932 L70 867 L146 834 L222 791 L309 748 L384 704 L460 661 L525 629 L579 618 L634 607 L671 596 L683 604 L695 590 L706 598 L720 580 L731 586 L764 569 L796 558 L828 547 L840 538 L852 545 L866 532 L880 539 L895 553 L904 569 L958 618 L1023 672 L1088 726 L1153 780 L1218 834 L1283 878 L1348 921 L1440 953 L1800 1000 L2440 1040 L2440 1300 L-1000 1300 Z';

export default function MountainHero() {
  return (
    <div className="relative h-[62vh] min-h-[420px] w-full overflow-hidden md:h-[80vh]">
      <svg
        viewBox="-1000 0 3440 1180"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect
          x="-1000"
          width="3440"
          height="1300"
          className="fill-wedding-mist"
        />
        <circle
          cx="900"
          cy="470"
          r="80"
          className="fill-wedding-sun motion-safe:animate-wedding-sunset"
        />
        <path d={BACK_PEAK} className="fill-wedding-stone" />
        <path d={FRONT_RIDGE} className="fill-wedding-taupe" />
      </svg>
      <p className="absolute inset-x-0 top-[10%] text-center text-xs font-medium tracking-[0.3em] uppercase md:text-sm">
        {WEDDING.motto}
      </p>
    </div>
  );
}
