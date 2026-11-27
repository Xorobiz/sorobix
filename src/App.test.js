import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the Sorobix IDE", () => {
  render(<App />);
  expect(screen.getByAltText("sorobix")).toBeInTheDocument();
  expect(screen.getByText(/execution center/i)).toBeInTheDocument();
});
