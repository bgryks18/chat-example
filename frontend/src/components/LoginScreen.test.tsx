import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginScreen } from "./LoginScreen";

describe("LoginScreen", () => {
  it("girilen geçerli kullanıcı adı ile onJoin çağrılır", async () => {
    const user = userEvent.setup();
    const onJoin = vi.fn();
    render(<LoginScreen onJoin={onJoin} />);

    const input = screen.getByLabelText(/kullanıcı adı/i);
    await user.type(input, "Ali");
    await user.click(screen.getByRole("button", { name: /sohbete gir/i }));

    expect(onJoin).toHaveBeenCalledWith("Ali");
  });

  it("tek karakterde buton disabled ve form submit ile hata gösterir", async () => {
    const user = userEvent.setup();
    const onJoin = vi.fn();
    render(<LoginScreen onJoin={onJoin} />);

    const input = screen.getByLabelText(/kullanıcı adı/i);
    await user.type(input, "A");
    expect(screen.getByRole("button", { name: /sohbete gir/i })).toBeDisabled();

    const form = input.closest("form");
    if (form) fireEvent.submit(form);
    expect(onJoin).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent(/en az 2 karakter/i);
  });
});
