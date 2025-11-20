export function descapitalize(str: string): string  {
    const firstLetter = str.at(0);
    if (!firstLetter){
        return str;
    }
    return firstLetter.toLowerCase() + str.substring(1);
}


export function toCamelCase(input: string): string {
    if (!input) return "";
    const words = input
        .replace(/[-_]/g, " ")
        .replace(/[^a-zA-Z0-9 ]/g, "")
        .trim()
        .split(/\s+/);

    return words
        .map((word, index) => {
            const lowerWord = word.toLowerCase();
            if (index === 0) {
                return lowerWord;
            }
            return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
        })
        .join("");
}