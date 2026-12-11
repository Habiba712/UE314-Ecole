import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Classe = sequelize.define('Classe', {
    nom: {
        type: DataTypes.STRING,
        allowNull: false
    },
    niveau: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

export default Classe;