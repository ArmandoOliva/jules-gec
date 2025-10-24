import { Request, Response } from 'express';
import { loginUser, refreshToken } from './services';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { accessToken, refreshToken } = await loginUser(email, password);
    res.json({ accessToken, refreshToken });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;
    const { accessToken } = await refreshToken(token);
    res.json({ accessToken });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

// ... other controller functions
