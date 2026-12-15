import { expect } from "chai";
import type PDFParser from "pdf2json";
import { getPageElementText, parsePdfIntoTextArray } from "../src/pdf2jsonUtils";

// Mirrors the pdf2json output shape: pages hold texts, texts hold plain-text runs.
const createPdfData = (pages: string[][]) => ({
    Pages: pages.map((texts) => ({
        Texts: texts.map((text) => ({ R: [{ T: text }] })),
    })),
});

const createParser = (pages: string[][]) =>
    ({ data: createPdfData(pages) } as unknown as PDFParser);

describe("pdf2jsonUtils", function () {
    describe("getPageElementText", function () {
        it("returns the text at the given page and text index", function () {
            const data = createPdfData([["first"], ["50% off, olá", "%41"]]);

            expect(getPageElementText(data, 1, 0)).to.equal("50% off, olá");
            expect(getPageElementText(data, 1, 1)).to.equal("%41");
        });
    });

    describe("parsePdfIntoTextArray", function () {
        it("returns the texts of all pages in order", function () {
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

        it("throws when the parser has no data yet", function () {
            const parser = { data: null } as unknown as PDFParser;

            expect(() => parsePdfIntoTextArray(parser)).to.throw(
                "The PDF has no data yet"
            );
        });
    });
});
