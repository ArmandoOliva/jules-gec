import { Model, DataTypes, Sequelize } from 'sequelize';

export default (sequelize: Sequelize) => {
  class Role extends Model {
    public id!: number;
    public name!: 'SuperAdmin' | 'Admin' | 'Staff' | 'Teacher' | 'Guardian' | 'Student';

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
  }

  Role.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.ENUM('SuperAdmin', 'Admin', 'Staff', 'Teacher', 'Guardian', 'Student'),
      allowNull: false,
      unique: true,
    },
  }, {
    sequelize,
    modelName: 'Role',
    tableName: 'roles',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  });

  return Role;
};
