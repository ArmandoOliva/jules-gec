import { Model, DataTypes, Sequelize } from 'sequelize';

export default (sequelize: Sequelize) => {
  class User extends Model {
    public id!: number;
    public email!: string;
    public password_hash!: string;
    public first_name!: string;
    public last_name!: string;
    public dpi!: string | null;
    public teacher_code!: string | null;
    public status!: 'active' | 'inactive';
    public type!: 'super_admin' | 'admin' | 'staff' | 'teacher' | 'guardian' | 'student';

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
  }

  User.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dpi: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    teacher_code: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      allowNull: false,
      defaultValue: 'active',
    },
    type: {
      type: DataTypes.ENUM('super_admin', 'admin', 'staff', 'teacher', 'guardian', 'student'),
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  });

  return User;
};
