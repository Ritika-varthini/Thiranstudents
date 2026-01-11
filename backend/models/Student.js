const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Student = sequelize.define("Student", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  title: DataTypes.STRING,
  shortBio: DataTypes.TEXT,
  story: DataTypes.TEXT,
  projects: DataTypes.JSON,
  strengths: DataTypes.JSON,
  feedback: DataTypes.TEXT,
});

module.exports = Student;
