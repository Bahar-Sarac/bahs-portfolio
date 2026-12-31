import Experiences from "../components/Experiences";
import Profile from "../components/Profile";

const Home = () => {
  return (
    <section className="p-4 bg-stone-100">
      <Profile />
      <Experiences />
    </section>
  );
};

export default Home;
