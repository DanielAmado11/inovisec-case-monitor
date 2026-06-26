import cases from "../data/cases.json";

export const getAllCases = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(cases);
    }, 1000);
  });
};
