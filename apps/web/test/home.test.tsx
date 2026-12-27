import { afterEach, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import app from "api";

import Home from "@/app/page";
import { Providers } from "@/components/providers";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

// Answers the page's requests without a server
const answer = (reply: (url: string) => Response | Promise<Response>) => {
  const fetch = mock(async (url: string | URL) => reply(String(url)));
  globalThis.fetch = fetch as unknown as typeof globalThis.fetch;
  return fetch;
};

const renderHome = () =>
  render(
    <Providers>
      <Home />
    </Providers>,
  );

test("loads products from the real API code and shows them", async () => {
  const fetch = answer((url) => app.request(url));
  renderHome();

  expect(await screen.findByText("Notebook")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Send a request" }));
  expect(await screen.findByText("Notebook")).toBeTruthy();
  expect(fetch).toHaveBeenCalledTimes(2);
});

test("says so when the API doesn't answer", async () => {
  answer(() => Promise.reject(new TypeError("Failed to fetch")));
  renderHome();

  expect(await screen.findByText(/No answer/)).toBeTruthy();
});

test("switches between light and dark", async () => {
  answer((url) => app.request(url));
  renderHome();
  await screen.findByText(/in \d+ ms/);
  const wasDark = document.documentElement.classList.contains("dark");

  fireEvent.click(screen.getByRole("button", { name: /light and dark/ }));
  expect(document.documentElement.classList.contains("dark")).toBe(!wasDark);
});
