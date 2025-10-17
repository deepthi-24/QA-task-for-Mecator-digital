import dotenv from 'dotenv';
dotenv.config();

export const env = {
  USERNAME: process.env.SAUCE_USERNAME ?? 'standard_user',
  PASSWORD: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
};
