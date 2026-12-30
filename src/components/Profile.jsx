import ProfileImg from "../assets/ProfileImg.jpeg";
import SocialAccounts from "./SocialAccounts";

const Profile = () => {
  return (
    <section className="flex items-center gap-4 p-16 rounded-2xl bg-purple-300">
      <img src={ProfileImg} className="rounded-full w-60 h-60" />
      <div className="flex flex-col gap-2 rounded-2xl">
        <h1 className="text-5xl font-bold">Bahar Saraç</h1>
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold">Yazılım Mühendisi</h2>
          <SocialAccounts />
        </div>
        <p className="text-sm">
          Bilgisayarlı görü (OpenCV, MediaPipe, YOLO), ürün geliştirme ve uçtan
          uca QA süreçlerini bir araya getiren yazılım mühendisiyim.
        </p>
      </div>
    </section>
  );
};

export default Profile;
