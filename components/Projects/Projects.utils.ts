/** Bento layout: the first and last cards span two columns, so seven cards fill three rows */
export const isWideCard = (index: number, total: number) => index === 0 || index === total - 1;
