import useFetch from "../../hooks/useFetch";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Skills from "../../components/Skills/Skills";
import Projects from "../../components/Projects/Projects";
import Journey from "../../components/Journey/Journey";
import Contact from "../../components/Contact/Contact";
function Home() {
  const { data, error } = useFetch("/data/content.json");

  if (error) {
    return <p>Le contenu n'a pas pu être chargé.</p>;
  }

  if (!data) {
    return <p>Chargement…</p>;
  }

  return (
    <main>
      <Hero profile={data.profile} />
      <About about={data.about} />
      <Skills
        intro={data.skillsIntro}
        skills={data.skills}
        practices={data.practices}
      />
      <Projects intro={data.projectsIntro} projects={data.projects} />
      <Journey intro={data.journeyIntro} journey={data.journey} />
      <Contact text={data.contactText} />
    </main>
  );
}

export default Home;
