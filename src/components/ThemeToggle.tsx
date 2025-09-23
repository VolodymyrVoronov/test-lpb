import { useThemeToggle } from "@/hooks/useThemeToggle";

const ThemeToggle = () => {
  const themeToggle = useThemeToggle();

  return themeToggle;
};

export default ThemeToggle;
