export default function AboutMe() {
  return (
    <section id="AboutMe" className="about--section">
      <div className="about--section--img">
        <img src={process.env.PUBLIC_URL + "/img/shubham yadav (2).png"} alt="About Me" style={{ borderRadius: "34px" }} />
      </div>
      <div className="hero--section--content--box about--section--box">
        <div className="hero--section--content">
          <p className="section--title">About</p>
          <h1 className="skills-section--heading">About Me</h1>
          <p className="hero--section-description">
          Hi, I’m Shubham Yadav — a Computer Science with AI student passionate about building innovative solutions at the intersection of web development, artificial intelligence, and data-driven technologies.

I enjoy transforming ideas into real-world applications, from AI-powered healthcare platforms like MyPocketDoctor, to IoT systems like the Smart Refrigerator, and AI tools such as DigitalSifarish and a Resume Analyzer. My focus is on creating solutions that are practical, user-friendly, and impactful, blending clean design with intelligent technology.
          </p>
          <p className="hero--section-description">
          I specialize in Front-End and Back-End development, UI/UX design, and AI/ML applications, working with tools such as React, Flask, Node.js, MongoDB, Python, and Spark SQL. I’m passionate about turning ideas into functional, user-friendly digital products while continuously learning and exploring emerging technologies. 
          </p>
        </div>
      </div>
    </section>
  );
}
