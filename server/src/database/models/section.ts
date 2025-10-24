import { Model, DataTypes, Sequelize } from 'sequelize';

export default (sequelize: Sequelize) => {
  class Section extends Model {
    public id!: number;
    public grade_id!: number;
    public name!: string;

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
  }

  Section.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    grade_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'grades',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'Section',
    tableName: 'sections',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        unique: true,
        fields: ['grade_id', 'name'],
      },
    ],
  });

  return Section;
};
