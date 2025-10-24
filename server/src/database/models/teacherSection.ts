import { Model, DataTypes, Sequelize } from 'sequelize';

export default (sequelize: Sequelize) => {
  class TeacherSection extends Model {
    public id!: number;
    public teacher_id!: number;
    public section_id!: number;
  }

  TeacherSection.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    teacher_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    section_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'sections',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
  }, {
    sequelize,
    modelName: 'TeacherSection',
    tableName: 'teacher_sections',
    timestamps: false,
  });

  return TeacherSection;
};
