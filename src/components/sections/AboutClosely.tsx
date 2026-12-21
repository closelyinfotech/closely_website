import TeamCollaboration from "../animations/TeamCollaboration";
import TeamExpertise from "./TeamExpertise";

export default function AboutClosely() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="wrap">
        <div className="about-intro">
          <div>
            <p className="eyebrow">06 / ABOUT CLOSELY</p>
            <h2 id="about-heading">
              Built around <br />
              <span>your vision</span>
              <b>.</b>
            </h2>
            <div className="about-story">
              <p>
                Closely Info Tech is an independent digital design and
                development studio based in India. We bring together creativity,
                technology and business understanding to build digital
                experiences that serve a purpose.
              </p>
              <p>
                From personal portfolios to business platforms, we work closely
                with our clients to turn their ideas into meaningful digital
                experiences.
              </p>
            </div>
          </div>
          <TeamCollaboration />
        </div>
        <TeamExpertise />
        <div className="studio-values">
          <div>
            <h3>Our Mission</h3>
            <p>
              Make quality digital solutions accessible to individuals and
              businesses of every size.
            </p>
          </div>
          <div>
            <h3>Our Vision</h3>
            <p>
              Become a trusted digital partner for businesses and individuals as
              they grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
