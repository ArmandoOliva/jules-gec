import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import sequelize from '@/config/database';
import initializeModels from '@/database/models';

const { User, Role } = initializeModels(sequelize);

const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'your-access-secret';

export const authorize = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: 'Authorization header missing' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Token missing' });
    }

    try {
      const decoded = jwt.verify(token, JWT_ACCESS_SECRET);
      const user = await User.findByPk(decoded.userId, {
        include: [{ model: Role, as: 'roles' }],
      });

      if (!user) {
        return res.status(401).json({ message: 'Invalid token' });
      }

      const userRoles = user.roles.map((role) => role.name);

      if (roles.length > 0 && !roles.some((role) => userRoles.includes(role))) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };
};
