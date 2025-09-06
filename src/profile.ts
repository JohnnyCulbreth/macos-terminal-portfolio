type Profile = {
  name: string;
  email: string;
  role: string;
  location: string;
  github: string;
};

/**
 *  Use this from everywhere
 *   inside the macOS website
 */

export const profile: Profile = {
  name: "John Doe",
  email: "john@johndoe.com",
  role: "Front-end Developer",
  github: "https://github.com/alexastagr",
  location: "Athens Greece",
};
