// Sample banner at the very top. Replace with your real ad (an image link or an ad network tag).
export default function AdBanner({ d }) {
  return (
    <div className="wrap">
      <a className="banner" href="#">
        <span className="adtag">{d.ad}</span>
        <span className="b-txt">
          <b className="ttl">{d.adt}</b>
          <small>{d.ads}</small>
        </span>
        <span className="b-cta">{d.adc}</span>
      </a>
    </div>
  );
}
