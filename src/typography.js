const nbsp = '\u00a0';
const shortWords = /(?:[авикусяо]|во|ко|со|обо?|из|без|для|до|за|на|над|от|под|перед|при|про|через|по|не|ни|но|или|что|как|чем)[ \t]+(?=[\p{L}\d«(])/giu;
const addressAbbreviations = /(?:г\.|ул\.|д\.|стр\.|корп\.|рис\.)[ \t]+(?=[\p{L}\d])/giu;

function joinAtWordBoundary(match, index, text) {
  return index && /[\p{L}\d]/u.test(text[index - 1]) ? match : match.trimEnd() + nbsp;
}

export function formatRussianText(text) {
  return text
    .replace(/([\p{Script=Cyrillic}\d])-(?=\p{Script=Cyrillic})/gu, '$1\u2011')
    .replace(/(\S)[ \t]+(?=[—–][ \t])/g, '$1' + nbsp)
    .replace(shortWords, joinAtWordBoundary)
    .replace(addressAbbreviations, joinAtWordBoundary)
    .replace(/строение[ \t]+(?=\d)/giu, joinAtWordBoundary)
    .replace(/(\d)[ \t]+(?=(?:%|₽|°C|(?:руб\.?|км|см|мм|МБ|ГБ|мин\.?|сек\.?|дней|часов)(?!\p{L})))/giu, '$1' + nbsp)
    .replace(/(BMW|Mercedes)[ \t]+(?=[A-Z][\d‑-]|GL[A-Z])/g, '$1' + nbsp)
    .replace(/(M4)[ \t]+(?=CSL\b)/g, '$1' + nbsp);
}
