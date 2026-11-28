import {fireEvent, render, screen, within} from "@testing-library/react";
import {afterAll, beforeAll, beforeEach, describe, expect, it} from "vitest";
import {Card} from "./Card";
import {projects} from "../../../../data/portfolioData";
import i18n from "../../../../i18n/i18n";

beforeAll(() => {
    Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
        configurable: true,
        value: function (this: HTMLDialogElement) {
            this.setAttribute("open", "");
        },
    });
    Object.defineProperty(HTMLDialogElement.prototype, "close", {
        configurable: true,
        value: function (this: HTMLDialogElement) {
            this.removeAttribute("open");
            this.dispatchEvent(new Event("close"));
        },
    });
});

beforeEach(async () => {
    await i18n.changeLanguage("en");
});

afterAll(() => {
    Reflect.deleteProperty(HTMLDialogElement.prototype, "showModal");
    Reflect.deleteProperty(HTMLDialogElement.prototype, "close");
});

describe("Project details", () => {
    it("keeps cards compact and shows the project information and links in a dialog", () => {
        const project = projects.find((item) => item.contributionKey)!;
        const {container} = render(<Card project={project}/>);
        expect(screen.queryByText(i18n.t(project.summaryKey))).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole("button", {name: /See more/}));

        const dialog = screen.getByRole("dialog", {name: i18n.t(project.titleKey)});
        expect(container).not.toContainElement(dialog);
        expect(within(dialog).getByText(i18n.t(project.summaryKey))).toBeInTheDocument();
        expect(within(dialog).getByText(i18n.t(project.contributionKey!))).toBeInTheDocument();
        expect(within(dialog).getByRole("list", {name: "Project technologies"})).toBeInTheDocument();
        expect(within(dialog).getByRole("link", {name: /Live demo/})).toHaveAttribute("href", project.demoUrl);
        expect(within(dialog).getByRole("link", {name: /View code/})).toHaveAttribute("href", project.codeUrl);
        expect(document.body.style.overflow).toBe("hidden");
        fireEvent.click(within(dialog).getByRole("button", {name: "Close project details"}));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        expect(document.body.style.overflow).toBe("");
        expect(screen.getByRole("button", {name: /See more/})).toHaveFocus();
    });

    it("handles Escape cancellation and supports projects without contribution details", () => {
        const project = projects.find((item) => !item.contributionKey)!;
        render(<Card project={project}/>);
        fireEvent.click(screen.getByRole("button", {name: /See more/}));
        const dialog = screen.getByRole("dialog");
        expect(within(dialog).getByText(i18n.t(project.summaryKey))).toBeInTheDocument();
        fireEvent(dialog, new Event("cancel", {cancelable: true}));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("closes on the backdrop but not on content, and restores scrolling on unmount", () => {
        const {unmount} = render(<Card project={projects[0]}/>);
        fireEvent.click(screen.getByRole("button", {name: /See more/}));
        fireEvent.click(screen.getByRole("heading", {level: 2}));
        expect(screen.getByRole("dialog")).toBeInTheDocument();
        fireEvent.click(screen.getByRole("dialog"), {clientX: -1, clientY: -1});
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole("button", {name: /See more/}));
        unmount();
        expect(document.body.style.overflow).toBe("");
    });
});
