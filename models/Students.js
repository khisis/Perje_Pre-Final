'use strict';

module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    student_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    fullname: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    }
  }, {
    tableName: 'Students',
    timestamps: false
  });

  Student.associate = function(models) {
    // Example: A student can have many enrollments
    Student.hasMany(models.Enrollment, {
      foreignKey: 'student_id',
      as: 'enrollments'
    });
  };

  return Student;
};
