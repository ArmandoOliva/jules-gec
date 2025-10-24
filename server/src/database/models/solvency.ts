import { Model, DataTypes, Sequelize } from 'sequelize';

export default (sequelize: Sequelize) => {
  class Solvency extends Model {
    public id!: number;
    public student_id!: number;
    public is_solved!: boolean;
    public status!: 'solvent' | 'insolvent';

    public readonly updated_at!: Date;
  }

  Solvency.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    student__id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'students',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      unique: true,
    },
    is_solved: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    status: {
      type: DataTypes.ENUM('solvent', 'insolvent'),
      allowNull: false,
      defaultValue: 'insolvent',
    },
  }, {
    sequelize,
    modelName: 'Solvency',
    tableName: 'solvency',
    timestamps: true,
    updatedAt: 'updated_at',
  });

  return Solvency;
};
