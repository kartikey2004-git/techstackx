import { describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CharactersPage from "./CharactersPage";

function renderCharactersPage() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <CharactersPage />
    </QueryClientProvider>
  );
}

describe("CharactersPage", () => {
  it("opens a character's modal with their details and closes it", async () => {
    const user = userEvent.setup();
    renderCharactersPage();

    const card = await screen.findByRole("button", { name: /view details for luke skywalker/i });
    await user.click(card);

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Luke Skywalker")).toBeInTheDocument();
    expect(within(dialog).getByText("Human")).toBeInTheDocument();
    expect(within(dialog).getByText("1.72 m")).toBeInTheDocument();
    expect(within(dialog).getByText("Tatooine")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
