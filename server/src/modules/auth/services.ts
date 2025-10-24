import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import sequelize from '@/config/database';
import initializeModels from '@/database/models';

const { User } = initializeModels(sequelize);

const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'your-access-secret';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret';

export const loginUser = async (email, password) => {
  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new Error('User not found');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new Error('Invalid password');
  }

  const accessToken = jwt.sign({ userId: user.id }, JWT_ACCESS_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ userId: user.id }, JWT_REFRESH_SECRET, { expiresIn: '7d' });

  return { accessToken, refreshToken };
};

export const refreshToken = async (token) => {
  try {
    const decoded = jwt.verify(token, JWT_REFRESH_SECRET);
    const user = await User.findByPk(decoded.userId);

    if (!user) {
      throw new Error('User not found');
    }

    const accessToken = jwt.sign({ userId: user.id }, JWT_ACCESS_SECRET, { expiresIn: '15m' });

    return { accessToken };
  } catch (error) {
    throw new Error('Invalid refresh token');
  }
};
