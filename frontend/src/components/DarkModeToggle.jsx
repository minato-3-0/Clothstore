import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/slices/uiSlice";

export default function DarkModeToggle() {
  const theme = useSelector((s) => s.ui.theme);
  const dispatch = useDispatch();
  return (
    <button className="btn-outline" onClick={() => dispatch(toggleTheme())}>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}