import useFetch from "../../hooks/useFetch";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Skills from "../../components/Skills/Skills";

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
    </main>
  );
}

export default Home;
