'use strict';

module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define('Course', {
    course_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    units: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'Courses',
    timestamps: false
  });

  Course.associate = function(models) {
    // define associations here if needed
    // e.g., Course.hasMany(models.Enrollment, { foreignKey: 'course_id' });
  };

  return Course;
};
