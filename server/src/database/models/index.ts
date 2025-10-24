import { Sequelize } from 'sequelize';
import User from './user';
import Role from './role';
import UserRole from './userRole';
// ... import other models

export default (sequelize: Sequelize) => {
  const models = {
    User: User(sequelize),
    Role: Role(sequelize),
    UserRole: UserRole(sequelize),
    // ... initialize other models
  };

  // Define associations
  models.User.belongsToMany(models.Role, { through: models.UserRole, foreignKey: 'user_id', as: 'roles' });
  models.Role.belongsToMany(models.User, { through: models.UserRole, foreignKey: 'role_id', as: 'users' });

  return models;
};
