import { atom } from "recoil";

export const emailAtom = atom<string>({
    key: "emailAtom",
    default: ""
});

export const questionsAtom = atom({
    key: "questionsAtom",
    default: []
});

export const selectedAnswersAtom = atom({
    key: "selectedAnswersAtom",
    default: {}
});
