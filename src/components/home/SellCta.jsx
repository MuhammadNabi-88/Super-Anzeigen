import Button from "../common/Button";

export default function SellCta() {
  return (
    <section className="section">
      <div className="container">
        <div className="sellcta">
          <div>
            <h2>Was liegt bei dir noch rum?</h2>
            <p>
              Mach Platz und Geld daraus. Deine Anzeige ist in unter 2 Minuten
              online, mit bis zu 10 Fotos.
            </p>
          </div>
          <Button to="/inserieren" size="lg" variant="accent" icon="plus">
            Jetzt inserieren
          </Button>
        </div>
      </div>
    </section>
  );
}
