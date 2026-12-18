import { useEffect, useState } from "react";
import { useSite } from "../../context/SiteContext";
import frontendCertImg from "../image/frontend-cert.jpg";

const HACKATHON_CERT_URL =
  "https://lab.marsit.uz/media/cert_media/students/29264/5cc17d3a052142528fded5ed97860aac.png";

const CERTIFICATES = [
  {
    id: "hackathon",
    icon: "🏆",
    titleKey: "hackathon",
    descKey: "hackathonDesc",
    image: HACKATHON_CERT_URL,
  },
  {
    id: "frontend",
    icon: "📜",
    titleKey: "frontendCert",
    descKey: "frontendCertDesc",
    image: frontendCertImg,
  },
];

const Certificate = () => {
  const { t } = useSite();
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [activeCert]);

  return (
    <section id="certificates" className="content-section fade-in">
      <div className="section-number">03</div>
      <h2 className="section-heading">
        {t.certificates.title.split(" ").slice(0, -1).join(" ")}{" "}
        <span className="accent-text">
          {t.certificates.title.split(" ").slice(-1)}
        </span>
      </h2>
      <p className="section-subtitle">{t.certificates.subtitle}</p>

      <div className="certificate-grid">
        {CERTIFICATES.map((cert) => (
          <button
            type="button"
            key={cert.id}
            className="cert-card scale-in"
            onClick={() => setActiveCert(cert)}
          >
            <div className="cert-cover">
              <div className="cert-seal">
                <span className="cert-seal-icon">{cert.icon}</span>
              </div>
              <span className="cert-cover-spark cert-cover-spark-one" aria-hidden="true">
                ✦
              </span>
              <span className="cert-cover-spark cert-cover-spark-two" aria-hidden="true">
                ✧
              </span>
            </div>

            <div className="cert-body">
              <div className="cert-body-head">
                <h4>{t.certificates[cert.titleKey]}</h4>
                <span className="cert-verified" aria-hidden="true">
                  ✦
                </span>
              </div>
              <p>{t.certificates[cert.descKey]}</p>
              <div className="cert-reveal-hint">
                {t.certificates.clickToReveal}
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeCert && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t.certificates[activeCert.titleKey]}
          onClick={() => setActiveCert(null)}
        >
          <div
            className="certificate-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="certificate-modal-header">
              <div>
                <span className="certificate-modal-kicker">
                  {t.certificates.title}
                </span>
                <h3>{t.certificates[activeCert.titleKey]}</h3>
              </div>
              <button
                type="button"
                className="certificate-modal-close"
                onClick={() => setActiveCert(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="certificate-modal-frame">
              <img
                src={activeCert.image}
                alt={t.certificates[activeCert.titleKey]}
                className="certificate-modal-image"
              />
            </div>

            <p className="certificate-modal-desc">
              {t.certificates[activeCert.descKey]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificate;
