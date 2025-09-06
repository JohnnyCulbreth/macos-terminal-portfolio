type Profile = {
  name: string;
  email: string;
  website: string;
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
  website: "https://website.com",
  role: "Full-Stack Developer",
  github: "github.com/johndoe",
  location: "Austin, TX",
};
