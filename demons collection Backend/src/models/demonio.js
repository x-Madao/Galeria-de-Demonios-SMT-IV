'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Demonio extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Demonio.belongsToMany(models.User ,{
        through: models.Obtenidos,
        foreignKey: 'demonioId',
        otherKey:'userId',
        as:'obtenidos'
      })
    }
  }
  Demonio.init({
    nombre: DataTypes.STRING,
    imagen: DataTypes.STRING,
    raza: DataTypes.STRING,
    fusion: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Demonio',
  });
  return Demonio;
};