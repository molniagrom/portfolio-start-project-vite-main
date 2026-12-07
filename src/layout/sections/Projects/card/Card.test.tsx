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
        const project = projects.find((item) => item.titleKey === "projects.starlions")!;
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

    it("shows only the demo for MingleHub on the card and in its details", () => {
        const project = projects.find((item) => item.titleKey === "projects.getTogether")!;
        render(<Card project={project}/>);

        const card = within(screen.getByRole("article"));
        expect(card.getByRole("link", {name: /Live demo/})).toHaveAttribute("href", "https://minglehub.eu/");
        expect(card.queryByRole("link", {name: /View code/})).not.toBeInTheDocument();

        fireEvent.click(card.getByRole("button", {name: /See more/}));
        const dialog = within(screen.getByRole("dialog", {name: i18n.t(project.titleKey)}));
        expect(dialog.getByRole("link", {name: /Live demo/})).toHaveAttribute("href", "https://minglehub.eu/");
        expect(dialog.queryByRole("link", {name: /View code/})).not.toBeInTheDocument();
        expect(dialog.getByText(i18n.t(project.contributionKey!))).toBeInTheDocument();
    });

    it("keeps the code link for Starlions on the card and in its details", () => {
        const project = projects.find((item) => item.titleKey === "projects.starlions")!;
        render(<Card project={project}/>);

        const card = within(screen.getByRole("article"));
        expect(card.getByRole("link", {name: /Live demo/})).toHaveAttribute("href", project.demoUrl);
        expect(card.getByRole("link", {name: /View code/})).toHaveAttribute("href", project.codeUrl);

        fireEvent.click(card.getByRole("button", {name: /See more/}));
        const dialog = within(screen.getByRole("dialog", {name: i18n.t(project.titleKey)}));
        expect(dialog.getByRole("link", {name: /Live demo/})).toHaveAttribute("href", project.demoUrl);
        expect(dialog.getByRole("link", {name: /View code/})).toHaveAttribute("href", project.codeUrl);
    });

    it("handles Escape cancellation and supports projects without contribution details", () => {
        const project = {...projects[0], contributionKey: undefined, resultKey: undefined};
        render(<Card project={project}/>);
        fireEvent.click(screen.getByRole("button", {name: /See more/}));
        const dialog = screen.getByRole("dialog");
        expect(within(dialog).getByText(i18n.t(project.summaryKey))).toBeInTheDocument();
        fireEvent(dialog, new Event("cancel", {cancelable: true}));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it.each(["ru", "en"])("renders complete translated details for all projects in %s", async (language) => {
        await i18n.changeLanguage(language);
        for (const project of projects) {
            const {unmount} = render(<Card project={project}/>);
            fireEvent.click(screen.getByRole("button", {name: `${i18n.t("projects.more")}: ${i18n.t(project.titleKey)}`}));
            const dialog = within(screen.getByRole("dialog", {name: i18n.t(project.titleKey)}));
            expect(project.contributionKey).toBeDefined();
            expect(project.resultKey).toBeDefined();
            for (const key of [project.summaryKey, project.contributionKey!, project.resultKey!]) {
                expect(i18n.t(key)).not.toBe(key);
                expect(dialog.getByText(i18n.t(key))).toBeInTheDocument();
            }
            expect(dialog.getByText(`${i18n.t("projects.role")}: ${i18n.t(project.roleKey ?? "main.title")}`)).toBeInTheDocument();
            expect(dialog.queryByText(/Project Manager/)).not.toBeInTheDocument();
            const technologies = within(dialog.getByRole("list", {name: i18n.t("projects.stack")}));
            for (const technology of project.stack) {
                expect(technologies.getByText(technology)).toBeInTheDocument();
            }
            unmount();
        }
    });

    it.each(["ru", "en"])("describes the verified sign-in methods in %s", async (language) => {
        await i18n.changeLanguage(language);
        expect(i18n.t("projectDetails.myKinopoisk.contribution")).toContain("TMDB");
        expect(i18n.t("projectDetails.musicFun.contribution")).toContain("OAuth");
        expect(i18n.t("projectDetails.musicFun.contribution")).toContain("APIHUB");
        expect(i18n.t("projectDetails.todolist.contribution")).toContain(language === "ru" ? "email и паролю" : "email and password");
        expect(i18n.t("projectDetails.todolist.contribution")).toContain("CAPTCHA");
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
