const PHRASES = [
  "Happy Birthday Sharifa",
  "December 24",
  "Queen Energy",
  "Sweetest Soul",
  "Bigger Dreams",
  "Endless Laughter",
  "Main Character",
];

function MarqueeGroup() {
  return (
    <span className="marquee__group">
      {PHRASES.map((phrase) => (
        <span className="marquee__item" key={phrase}>
          <span>{phrase}</span>
          <span className="marquee__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </span>
  );
}

/** A bright ticker strip separating the hero from the memories. */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </div>
  );
}
