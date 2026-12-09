function enableAnalytics() {
  const script =
    document.createElement("script");

  script.src =
    "https://static.cloudflareinsights.com/beacon.min.js";

  script.defer = true;

  script.setAttribute(
    "data-cf-beacon",
    '{"token":"7901ccbb03b24e8dae1e10c99aa567fd"}'
  );

  document.head.appendChild(script);
}
function getConsent() {
  const value =
    localStorage.getItem("consent");

  if (value === null) {
    return null;
  }

  return value === "true";
}

function setConsent(value) {
  localStorage.setItem(
    "consent",
    value.toString()
  );
}

export default function ConsentBanner() {

  if (getConsent() !== null) {
    return null;
  }

  const acceptAnalytics = () => {
  setConsent(true);
  enableAnalytics();
  window.location.reload();
};

  const declineAnalytics = () => {
    setConsent(false);
    window.location.reload();
  };

if (getConsent() === true) {
  const existingScript =
    document.querySelector(
      '[data-cf-beacon]'
    );

  if (!existingScript) {
    enableAnalytics();
  }
}
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "1rem",
        backgroundColor: "#f5f5f5",
        borderTop: "1px solid #ccc",
        zIndex: 1000,
      }}
    >
      <p>
        Tämä sovellus käyttää anonyymia
        analytiikkaa käytettävyyden
        arviointiin.
      </p>

      <button onClick={acceptAnalytics}>
        Hyväksy analytiikka
      </button>

      <button onClick={declineAnalytics}>
        Hylkää
      </button>
    </div>
  );
}