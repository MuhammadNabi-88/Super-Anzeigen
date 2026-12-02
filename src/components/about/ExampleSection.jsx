import DemoAd from "./DemoAd";
import ChatSafety from "./ChatSafety";

export default function ExampleSection() {
  return (
    <section className="about-section" aria-labelledby="example-title">
      <div className="about-wrap">
        <h2 id="example-title" className="about-h2">
          So sieht’s aus
        </h2>
        <p className="about-lead">Eine Beispielanzeige und der Chat dazu. Du bleibst sicher, wenn du auf diese Warnsignale achtest.</p>
        <div className="about-example">
          <DemoAd />
          <ChatSafety />
        </div>
      </div>
    </section>
  );
}
