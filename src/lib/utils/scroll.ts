export const scrollToSection = (id: string): void => {
	document.getElementById(id)?.scrollIntoView(true);
};
