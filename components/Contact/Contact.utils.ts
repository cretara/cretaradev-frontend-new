/** The first contact link is the primary action; the others are secondary */
export const getContactButtonClass = (index: number) => (index === 0 ? "btn-solid" : "btn-ghost");
