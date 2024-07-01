import bcrypt from "bcrypt";

export const hash = async (password: string): Promise<string | void> => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashpass = await bcrypt.hash(password, salt);
    return hashpass;
  } catch (error) {
    console.error("Error hashing password", error);
  }
};

export const compare = async (inputPassword: string, dbPassword: string): Promise<boolean | void> => {
  try {
    const matchPassword = await bcrypt.compare(inputPassword, dbPassword);
    return matchPassword;
  } catch (error) {
    console.error("Wrong password", error);
  }
};
