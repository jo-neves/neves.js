import { expect } from "chai";
import type { PDFParser } from "../src/pdf2json";
import { getPageElementText, parsePdfIntoTextArray } from "../src/pdf2jsonUtils";

// Mirrors the pdf2json output shape: pages hold texts, texts hold URI-encoded runs.
const createPdfData = (pages: string[][]) => ({
    Pages: pages.map((texts) => ({
        Texts: texts.map((text) => ({ R: [{ T: encodeURIComponent(text) }] })),
    })),
});

const createParser = (pages: string[][]) =>
    ({ data: createPdfData(pages) } as unknown as PDFParser);

describe("pdf2jsonUtils", function () {
    describe("getPageElementText", function () {
        it("returns the decoded text at the given page and text index", function () {
            const data = createPdfData([["first"], ["second", "50% off, olá"]]);

            expect(getPageElementText(data, 1, 1)).to.equal("50% off, olá");
        });
    });

    describe("parsePdfIntoTextArray", function () {
        it("returns the decoded texts of all pages in order", function () {
            const parser = createParser([["a b", "c"], [], ["d/e"]]);

            expect(parsePdfIntoTextArray(parser)).to.deep.equal([
                "a b",
                "c",
                "d/e",
            ]);
        });

        it("returns an empty array when there are no pages", function () {
            expect(parsePdfIntoTextArray(createParser([]))).to.deep.equal([]);
        });
    });
});
