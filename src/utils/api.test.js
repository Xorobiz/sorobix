jest.mock("axios", () => ({
  __esModule: true,
  default: {
    post: jest.fn(() => Promise.resolve({ data: { status: true } })),
  },
}));

import Axios from "axios";
import Api from "./api";

test("posts account generation to the configured backend", async () => {
  const api = new Api();
  await api.generateKey();

  expect(Axios.post).toHaveBeenCalledWith(
    "https://backend.sorobix.xyz/api/account",
    { username: "sorobix" }
  );
});

test("normalizes unexpected API failures", async () => {
  Axios.post.mockRejectedValueOnce(new Error("network down"));
  const api = new Api();

  await expect(api.generateKey()).resolves.toEqual({
    status: false,
    message: "Unexpected error! Please try again.",
  });
});
