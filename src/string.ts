export const emptyString = "";
export const spaceString = " ";

/**
 * Specifies if a string is null or undefined.
 */
export const isStrNullOrUndefined = (
    value: string | undefined | null
): boolean => {
    return value === undefined || value === null;
};

export const isStrNullOrEmpty = (value: string | undefined | null): boolean => {
    return isStrNullOrUndefined(value) || value === emptyString;
};

export const isStrNullOrWhiteSpace = (
    value: string | undefined | null
): boolean => {
    return isStrNullOrEmpty(value) || value?.trim().length === 0;
};

/**
 * Specifies if the whole string represents a finite number.
 */
export const isStrNumeric = (value: string | undefined | null) => {
    // Number() converts blank strings to 0, so they must be rejected first.
    return !isStrNullOrWhiteSpace(value) && Number.isFinite(Number(value));
};

export const strStartsWithAnyOf = (
    input: string,
    ...params: string[]
): boolean => {
    for (let i = 0; i < params.length; ++i) {
        if (input.startsWith(params[i])) {
            return true;
        }
    }

    return false;
};

export const strEqualsAnyOf = (input: string, ...params: string[]): boolean => {
    for (let i = 0; i < params.length; ++i) {
        if (input === params[i]) {
            return true;
        }
    }

    return false;
};

/**
 * Upper-cases the first letter of a string and lower-cases the rest.
 */
export const toTitleCaseWord = (input: string): string => {
    if (isStrNullOrWhiteSpace(input)) {
        return input;
    }

    return `${input[0].toUpperCase()}${input.slice(1).toLowerCase()}`;
};

/**
 * Converts each whitespace-separated word to title case, keeping the original whitespace.
 */
export const toTitleCaseSentence = (input: string): string => {
    if (isStrNullOrWhiteSpace(input)) {
        return input;
    }

    return input.replace(/\S+/g, (word) => toTitleCaseWord(word));
};

export const countStrBytes = (value: string): number => {
    return new TextEncoder().encode(value).length;
};

export const removeBom = (value: string) => {
    if (value.charCodeAt(0) === 0xfeff) {
        return value.slice(1);
    }

    return value;
};
