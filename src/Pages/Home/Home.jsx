import useFetch from "../../hooks/useFetch";
import Hero from "../../components/Hero/Hero";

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
    </main>
  );
}

export default Home;
