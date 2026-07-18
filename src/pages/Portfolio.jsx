import Header from "../components/Header";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Form from "../components/Form";
import projects from "../data/projects";

function Portfolio() {
  return (
    <>
      <Header />

      {/* Hero Section */}

      <section className="hero">

        <div className="hero-left">

          <h3>Hello, I'm</h3>

          <h1>Shiv Prakash Tiwari</h1>
          <h3>Full Stack Web Developer</h3>

          <p>
            Passionate about building responsive and user-friendly web
            applications using React, Node.js, Express, and MongoDB.
          </p>

          <div className="hero-buttons">

           <a href="#projects">
          <button className="primary-btn">View Projects</button>
          </a>

            <a href="#contact">
            <button className="secondary-btn">Contact Me</button>
            </a>

          </div>

        </div>

        <div className="hero-right">

          <div className="profile-circle">

            👨‍💻

          </div>

        </div>

      </section>

      {/* About */}

      <section className="about" id="about">

        <h2>About Me</h2>

       <p>
        I am a dedicated Computer Science student and an aspiring Full Stack
        Developer with a passion for creating modern, responsive, and user-centric
        web applications. I enjoy transforming ideas into functional digital
        solutions using technologies such as React, Node.js, Express, and MongoDB.
        Through projects like ShopNest, Task Tracker, and Weather App, I have gained
        hands-on experience in frontend and backend development, REST APIs, database
        integration, and responsive UI design. I am a quick learner who enjoys
        solving real-world problems, exploring new technologies, and continuously
        improving my technical skills to become a proficient software developer.
        </p>

        <div className="skills">

          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>Git</span>

        </div>

      </section>

      {/* Education */}

      <section id="education">

        <h2>Education</h2>

        <div className="education-card">

          <h3>B.Tech Computer Science</h3>

          <p>KIET Group of Institutions</p>

          <p>CGPA : 8.4</p>

          <span>2024 - Present</span>

        </div>


        <div className="education-card">

          <h3>Intermediate</h3>

          <p>Udai Pratap Public School</p>

          <p>Percentage - 90%</p>

          <span>2024</span>

        </div>


<div className="education-card" >

          <h3>High School</h3>

          <p>Sacred Heart School</p>

          <p>Percentage : 94% </p>

          <span>2022</span>

        </div>

        
      </section>

      {/* Projects */}

      <section id="projects">

  <h2>My Projects</h2>

  <div className="projects-container">

    {projects.map((project) => (
      <Card
        key={project.id}
        title={project.title}
        description={project.description}
        image={project.image}
        tech={project.tech}
        link={project.link}
      />
    ))}

  </div>

</section>

      {/* Contact */}

      <section id="contact">

        <h2>Contact Me</h2>

        <Form />

      </section>

      <Footer />

    </>
  );
}

export default Portfolio;