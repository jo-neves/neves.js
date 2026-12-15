import type PDFParser from "pdf2json";

/**
 * Gets the text of an element from the output of pdf2json 4 or later, which is plain text (not URI-encoded).
 */
export const getPageElementText = (data: any, iPage: number, iText: number): string => {
    return data.Pages[iPage].Texts[iText].R[0].T;
};

/**
 * Gets the texts of all pages, in order. The parser must have finished loading the PDF.
 */
export const parsePdfIntoTextArray = (pdfParser: PDFParser) => {
    const rawData = pdfParser.data as PDFParser.Output | null;

    if (rawData === null) {
        throw new Error(
            "The PDF has no data yet. Wait for the pdfParser_dataReady event, then try again."
        );
    }

    let allPageTexts: string[] = [];

    for (let iPage = 0; iPage < rawData.Pages.length; ++iPage) {
        for (
            let iText = 0;
            iText < rawData.Pages[iPage].Texts.length;
            ++iText
        ) {
            allPageTexts.push(getPageElementText(rawData, iPage, iText));
        }
    }

    return allPageTexts;
};
