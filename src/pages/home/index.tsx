import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  const goAbout = () => {
    navigate("/about");
  };
  return (
    <>
      <div>Home Page</div>
      <button onClick={goAbout}>About</button>
    </>
  );
}
