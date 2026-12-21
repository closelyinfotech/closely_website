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
              Three developers.
              <br />
              <span>One vision</span>
              <b>.</b>
            </h2>
            <div className="about-story">
              <p>
                Closely Info Tech is an independent digital studio based in
                India, founded by three developers with a shared passion for
                design, technology and problem-solving.
              </p>
              <p>
                We started Closely to help individuals, entrepreneurs and
                growing businesses establish their digital presence through
                thoughtfully designed websites and custom applications.
              </p>
              <p>
                From understanding your requirements to launching your website,
                we work closely with you at every step.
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
        <div className="about-closing">
          <h3>Why Closely?</h3>
          <p>
            Because we believe the best digital experiences are created by
            working <span>closely</span> together.
          </p>
        </div>
      </div>
    </section>
  );
}
