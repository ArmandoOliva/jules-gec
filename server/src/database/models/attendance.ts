import { Model, DataTypes, Sequelize } from 'sequelize';

export default (sequelize: Sequelize) => {
  class Attendance extends Model {
    public id!: number;
    public student_id!: number;
    public check_in!: Date | null;
    public check_out!: Date | null;
    public local_date!: Date;

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
  }

  Attendance.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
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
    check_in: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    check_out: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    local_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'Attendance',
    tableName: 'attendance',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['student_id', 'local_date'],
      },
      {
        fields: ['local_date'],
      },
      {
        fields: ['student_id', 'local_date', 'check_out'],
        where: {
          check_out: null,
        },
      },
    ],
  });

  return Attendance;
};
