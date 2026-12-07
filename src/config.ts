// Which mobile stack the site shows, set from env vars at build time.
//   VITE_REACT_NATIVE=true  -> React Native
//   VITE_NATIVE=true        -> Kotlin (Android) + Swift (iOS)
// Both can be on. If native is off, React Native is shown so the stack is never empty.

const flag = (v: string | undefined) => v?.trim().toLowerCase() === "true";

export const SHOW_NATIVE = flag(import.meta.env.VITE_NATIVE);
export const SHOW_REACT_NATIVE = flag(import.meta.env.VITE_REACT_NATIVE) || !SHOW_NATIVE;

/** tech names for tag lists, e.g. ["React Native", "Kotlin", "Swift"] */
export const MOBILE_TECH: string[] = [
  ...(SHOW_REACT_NATIVE ? ["React Native"] : []),
  ...(SHOW_NATIVE ? ["Kotlin", "Swift"] : []),
];

/** android-only apps: Swift is left out */
export const ANDROID_TECH: string[] = MOBILE_TECH.filter((t) => t !== "Swift");

/** phrase for prose, e.g. "React Native", "Kotlin + Swift", "React Native, Kotlin + Swift" */
export const MOBILE_LABEL: string = [
  ...(SHOW_REACT_NATIVE ? ["React Native"] : []),
  ...(SHOW_NATIVE ? ["Kotlin + Swift"] : []),
].join(", ");
