import { marqueeContent } from '../data/content';
import './Marquee.css';

function MarqueeSequence({ ariaHidden = false }) {
  // Repeat phrases enough times per half so wide viewports never expose a seam
  const repeated = [
    ...marqueeContent.items,
    ...marqueeContent.items,
    ...marqueeContent.items,
  ];

  return (
    <div className="marquee-group" aria-hidden={ariaHidden}>
      {repeated.map((phrase, idx) => (
        <span className="marquee-item" key={`${phrase}-${idx}`}>
          <span>{phrase}</span>
          <span className="marquee-star star-spin" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="marquee-section" aria-label="Nilai gerakan Perkantas Salatiga">
      <div className="marquee-wrapper">
        <div className="marquee-track">
          <MarqueeSequence />
          <MarqueeSequence ariaHidden />
        </div>
      </div>
    </section>
  );
}
