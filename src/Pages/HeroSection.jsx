export default function HeroSection() {
  return (
    <section id="heroSection" className="hero--section">
      <div className="hero--section--content--box">
        <div className="hero--section--content">
          <p className="section--title">Hey, I'm Shubham</p>
          <h1 
             className="hero--section--title" 
            style={{ fontSize: "28px", fontWeight: "600" }}
          >
        <span className="hero--section-title--color">
        Full Stack Developer | AI Enthusiast
      </span>{" "}
  <br />
</h1>

<p 
  className="hero--section-description" 
  style={{ fontSize: "16px", lineHeight: "1.6", maxWidth: "700px" }}
>
I’m a Computer Science with AI student at BCU/Sunway, passionate about building intelligent and user-friendly solutions. My experience spans projects like MyPocketDoctor, an IoT Smart Refrigerator, and DigitalSifarish, leveraging Python, Flask, React, Node.js, and machine learning. I thrive on solving real-world challenges through teamwork, clean design, and innovation, with a strong focus on data-driven decision-making.
</p>

        </div>
        <button className="btn btn-primary">Get In Touch</button>
      </div>
      <div className="hero--section--img">
        <img src={process.env.PUBLIC_URL + "/img/hero-page.png"} alt="Hero Section" style={{ borderRadius: "34px" }} />
      </div>
    </section>
  );
}
