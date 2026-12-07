import {readFileSync} from "node:fs";
import {JSDOM} from "jsdom";

const html = readFileSync("index.html", "utf8");

describe("Page bootstrap", () => {
    it("keeps the full fallback out of the JavaScript-enabled page and shows contact details when the entry script fails", () => {
        const page = new JSDOM(html, {
            runScripts: "dangerously",
            url: "https://example.com/",
        });

        expect(page.window.document.querySelector("#root")?.textContent).toContain("Загружаем портфолио");
        expect(page.window.document.querySelector("#root")?.textContent).not.toContain("MingleHub");

        page.window.document.querySelector("#app-entry")?.dispatchEvent(new page.window.Event("error"));

        const error = page.window.document.querySelector<HTMLElement>("#boot-error");
        expect(error?.style.display).toBe("block");
        expect(error?.querySelector('a[href="mailto:mgrom250@gmail.com"]')).not.toBeNull();
        expect(page.window.document.querySelector<HTMLElement>("#boot-loading")?.style.display).toBe("none");
        page.window.close();
    });

    it("keeps project links available when JavaScript is disabled", () => {
        const page = new JSDOM(html, {url: "https://example.com/"});

        expect(page.window.document.querySelector("#no-script")?.textContent).toContain("MingleHub");
        expect(page.window.document.querySelector('#no-script a[href="https://minglehub.eu/"]')).not.toBeNull();
        expect(page.window.document.querySelector('#no-script a[href="https://github.com/vmccnc/meetings-web-react"]')).toBeNull();
        expect(page.window.document.querySelector('#no-script a[href="https://github.com/starloinsfront/starlions"]')).not.toBeNull();
        expect(page.window.document.querySelector('#no-script a[href="mailto:mgrom250@gmail.com"]')).not.toBeNull();
        page.window.close();
    });
});
