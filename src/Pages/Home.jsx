import Header from "../components/Header";
import NavBar from "../components/NavBar";
import About from "../components/About";
import Skills from "../components/Skills";
import Footer from "../components/Footer";

function Home() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Vite",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Python",
  ];

  return (
    <>
      <Header
        name="Ayushi"
        themeColor="teal"
      />

      <NavBar />

      <About />

      <Skills skillList={skills} />

      <Footer />
    </>
  );
}

export default Home;