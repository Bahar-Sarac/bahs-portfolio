import { IoLogoGithub } from "react-icons/io";
import { IoLogoLinkedin } from "react-icons/io";

const SocialAccounts = () => {
  return (
    <ul className="flex gap-2">
      <a href="https://github.com/Bahar-Sarac">
        <IoLogoGithub className="text-black text-xl" />
      </a>
      <a href="https://www.linkedin.com/in/bahar-sarac/">
        <IoLogoLinkedin className="text-black text-xl" />
      </a>
    </ul>
  );
};

export default SocialAccounts;
