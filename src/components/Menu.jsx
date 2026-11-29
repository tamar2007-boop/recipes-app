import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Menu() {
  const currentUser = useSelector((state) => state.user.currentUser);

  return (
    <nav>
      <Link to="/">דף הבית</Link>
      <Link to="/register">הרשם</Link>
      <Link to="/login">התחבר</Link>
      {currentUser && <Link to="/add-recipe">הוספת מתכון</Link>}
    </nav>
  );
}

export default Menu;