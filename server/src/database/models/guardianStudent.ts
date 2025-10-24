import { Model, DataTypes, Sequelize } from 'sequelize';

export default (sequelize: Sequelize) => {
  class GuardianStudent extends Model {
    public guardian_id!: number;
    public student_id!: number;
  }

  GuardianStudent.init({
    guardian_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'guardians',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    student_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'students',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
  }, {
    sequelize,
    modelName: 'GuardianStudent',
    tableName: 'guardian_students',
    timestamps: false,
  });

  return GuardianStudent;
};
