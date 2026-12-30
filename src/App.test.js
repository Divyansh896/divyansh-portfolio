import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./Components/Navbar/Navbar", () => () => (
  <nav>
    <a href="/">Divyansh</a>
    <a href="/projects">Projects</a>
  </nav>
));
jest.mock("./Components/Footer/Footer", () => () => <footer>Footer</footer>);
jest.mock("./Components/HomePage/Homepage", () => () => <main>Home</main>);
jest.mock("./Components/Projects/Projects", () => () => <main>Projects</main>);
jest.mock("./Components/ContactForm/ContactForm", () => () => (
  <main>Contact</main>
));

test("renders the portfolio navigation", () => {
  render(<App />);

  expect(screen.getByRole("link", { name: /divyansh/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /projects/i })).toBeInTheDocument();
});
