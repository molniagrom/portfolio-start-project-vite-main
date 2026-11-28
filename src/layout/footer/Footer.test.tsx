import {render, screen} from "@testing-library/react";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {Footer} from "./Footer";
import i18n from "../../i18n/i18n";

beforeEach(async () => {
    await i18n.changeLanguage("en");
    vi.useFakeTimers();
});

afterEach(() => vi.useRealTimers());

describe("Footer copyright", () => {
    it.each([2026, 2027])("shows only the current year in %i", (year) => {
        vi.setSystemTime(new Date(year, 0, 1));
        render(<Footer/>);

        expect(screen.getByText(`All Rights Reserved © ${year}`, {exact: true})).toBeInTheDocument();
    });
});
