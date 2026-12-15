import {
    countStrBytes,
    isStrNullOrEmpty,
    isStrNullOrUndefined,
    isStrNullOrWhiteSpace,
    isStrNumeric,
    removeBom,
    strEqualsAnyOf,
    strStartsWithAnyOf,
    toTitleCaseWord,
    toTitleCaseSentence,
} from "../src/string";
import { expect, should } from "chai";
import { TestDataFrame } from "./types";

describe("strings", function () {
    this.beforeAll(() => {
        should();
    });

    describe("isStrNullOrUndefined", function () {
        it("specifies if a string is null or undefined", function () {
            const data: TestDataFrame<string | null | undefined, boolean> = [
                // Tuple: input, expected
                { input: null, expected: true },
                { input: undefined, expected: true },
                { input: "", expected: false },
                { input: "foo", expected: false },
            ];

            data.forEach((dataItem) => {
                isStrNullOrUndefined(dataItem.input).should.equal(
                    dataItem.expected,
                    String(dataItem.input)
                );
            });
        });
    });

    describe("isStrNullOrEmpty", function () {
        it("specifies if a string is null/undefined or empty of value", function () {
            const data: TestDataFrame<string | null | undefined, boolean> = [
                // Tuple: input, expected
                { input: null, expected: true },
                { input: undefined, expected: true },
                { input: "", expected: true },
                { input: "   ", expected: false },
                { input: "foo    ", expected: false },
                { input: "foo", expected: false },
            ];

            data.forEach((dataItem) => {
                isStrNullOrEmpty(dataItem.input).should.equal(
                    dataItem.expected,
                    String(dataItem.input)
                );
            });
        });
    });

    describe("isStrNullOrWhiteSpace", function () {
        it("specifies if a string is null/undefined or only white space", function () {
            const data: TestDataFrame<string | null | undefined, boolean> = [
                // Tuple: input, expected
                { input: null, expected: true },
                { input: undefined, expected: true },
                { input: "", expected: true },
                { input: "   ", expected: true },
                { input: "\t\n", expected: true },
                { input: "foo    ", expected: false },
                { input: "foo", expected: false },
            ];

            data.forEach((dataItem) => {
                isStrNullOrWhiteSpace(dataItem.input).should.equal(
                    dataItem.expected,
                    String(dataItem.input)
                );
            });
        });
    });

    describe("isStrNumeric", function () {
        it("specifies if a string is numeric", function () {
            const data: TestDataFrame<string | null | undefined, boolean> = [
                // Tuple: input, expected
                { input: "123", expected: true },
                { input: "1.23", expected: true },
                { input: "-5", expected: true },
                { input: "+5", expected: true },
                { input: ".5", expected: true },
                { input: "1e3", expected: true },
                { input: "0x1F", expected: true },
                { input: " 42 ", expected: true },
                { input: null, expected: false },
                { input: undefined, expected: false },
                { input: "", expected: false },
                { input: "  ", expected: false },
                { input: "abc", expected: false },
                { input: "12abc", expected: false },
                { input: "1.2.3", expected: false },
                { input: "1,5", expected: false },
                { input: "-", expected: false },
                { input: "Infinity", expected: false },
                { input: "NaN", expected: false },
            ];

            data.forEach((dataItem) => {
                isStrNumeric(dataItem.input).should.equal(
                    dataItem.expected,
                    String(dataItem.input)
                );
            });
        });
    });

    describe("strStartsWithAnyOf", function () {
        it("specifies if a string starts with any of the input parameters", function () {
            const inputStr = "foo";

            const data: TestDataFrame<string | string[], boolean> = [
                // Tuple: input, expected
                { input: ["fo"], expected: true },
                { input: ["foo"], expected: true },
                { input: ["bar", "fo"], expected: true },
                { input: [], expected: false },
                {
                    input: [" ", "bar", "foobar", "fo ", "foo "],
                    expected: false,
                },
            ];

            data.forEach((dataItem) => {
                strStartsWithAnyOf(inputStr, ...dataItem.input).should.equal(
                    dataItem.expected,
                    JSON.stringify(dataItem)
                );
            });
        });
    });

    describe("strEqualsAnyOf", function () {
        it("specifies if a string equals to any of the input parameters", function () {
            const inputStr = "foo";

            const data: TestDataFrame<string[], boolean> = [
                // Tuple: input, expected
                { input: ["foo"], expected: true },
                { input: ["bar", "foo"], expected: true },
                { input: [], expected: false },
                { input: ["bar"], expected: false },
                {
                    input: [" ", "bar", "foobar", "fo ", "foo "],
                    expected: false,
                },
            ];

            data.forEach((dataItem) => {
                strEqualsAnyOf(inputStr, ...dataItem.input).should.equal(
                    dataItem.expected,
                    JSON.stringify(dataItem)
                );
            });

            strEqualsAnyOf(inputStr, "foo").should.equal(true);
        });
    });

    describe("toTitleCaseWord", function () {
        it("upper cases the first letter of a string", function () {
            const data: TestDataFrame<string, string> = [
                // Tuple: input, expected
                {
                    input: "eighty percent of success is showing up",
                    expected: "Eighty percent of success is showing up",
                },
                {
                    input: "dream",
                    expected: "Dream",
                },
                {
                    input: "BETTER",
                    expected: "Better",
                },
                { input: "a", expected: "A" },
                { input: "", expected: "" },
                { input: "  ", expected: "  " },
            ];

            data.forEach((dataItem) => {
                toTitleCaseWord(dataItem.input).should.equal(
                    dataItem.expected,
                    JSON.stringify(dataItem)
                );
            });
        });

        it("returns null when an untyped caller passes null", function () {
            expect(toTitleCaseWord(null as unknown as string)).to.equal(null);
        });
    });

    describe("toTitleCaseSentence", function () {
        it("converts a sentence to title case", function () {
            const data: TestDataFrame<string, string> = [
                // Tuple: input, expected
                {
                    input: "Well done is better than well said",
                    expected: "Well Done Is Better Than Well Said",
                },
                {
                    input: "TRY IT AGAIN. FAIL AGAIN. FAIL BETTER",
                    expected: "Try It Again. Fail Again. Fail Better",
                },
                {
                    input: "the harder i work, the luckier i get",
                    expected: "The Harder I Work, The Luckier I Get",
                },
                {
                    input: "does this          work?",
                    expected: "Does This          Work?",
                },
                { input: "foo\nbar\tbaz", expected: "Foo\nBar\tBaz" },
                { input: "  foo bar ", expected: "  Foo Bar " },
                { input: "", expected: "" },
                { input: " \n ", expected: " \n " },
            ];

            data.forEach((dataItem) => {
                toTitleCaseSentence(dataItem.input).should.equal(
                    dataItem.expected,
                    JSON.stringify(dataItem)
                );
            });
        });

        it("returns null when an untyped caller passes null", function () {
            expect(toTitleCaseSentence(null as unknown as string)).to.equal(
                null
            );
        });
    });

    describe("countStrBytes", function () {
        it("calculates the string length in bytes", function () {
            const data: TestDataFrame<string, number> = [
                // Tuple: input, expected
                { input: "dfgbh", expected: 5 },
                { input: "dfgbhdd dfb sdfghb sdftgh,.", expected: 27 },
                { input: "gYhYh(89=6/  ", expected: 13 },
                { input: "    ", expected: 4 },
                { input: "", expected: 0 },
                { input: "é€😀", expected: 9 },
            ];

            data.forEach((dataItem) => {
                countStrBytes(dataItem.input).should.equal(dataItem.expected);
            });
        });
    });

    describe("removeBom", function () {
        it("removes only a leading byte order mark", function () {
            const data: TestDataFrame<string, string> = [
                // Tuple: input, expected
                { input: "\ufefffoo", expected: "foo" },
                { input: "foo", expected: "foo" },
                { input: "", expected: "" },
                { input: "foo\ufeffbar", expected: "foo\ufeffbar" },
            ];

            data.forEach((dataItem) => {
                removeBom(dataItem.input).should.equal(
                    dataItem.expected,
                    JSON.stringify(dataItem)
                );
            });
        });
    });
});
