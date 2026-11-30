import { contact } from "./data";

/* The CV as a small stack of drawing sheets. On hover the pages fan out like
   paper spread on a drafting table; a click downloads the PDF. */
export default function CvSheet() {
  const { cv } = contact;
  return (
    <a
      className="cvsheet"
      href={cv.href}
      download={cv.file}
      aria-label={`Download my CV, a ${cv.pages}-page PDF, ${cv.size}`}
    >
      <span className="cvsheet__stack" aria-hidden="true">
        {[3, 2, 1].map((n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={n}
            className={`cvsheet__page cvsheet__page--${n}`}
            src={`/cv/page-${n}.webp`}
            alt=""
            width={240}
            height={339}
            loading="lazy"
            decoding="async"
          />
        ))}
      </span>
      <span className="cvsheet__text">
        <span className="cvsheet__title">Download my CV</span>
        <span className="cvsheet__meta">
          {cv.pages}-page PDF, {cv.size}
        </span>
      </span>
      <svg className="cvsheet__arrow" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
