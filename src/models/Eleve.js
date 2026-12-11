import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Eleve = sequelize.define('Eleve', {
    nom: {
        type: DataTypes.STRING,
        allowNull: false
    },
    prenom: {
        type: DataTypes.STRING,
        allowNull: false
    },
    dateNaissance: {
        type: DataTypes.DATEONLY,
        allowNull: false
    }
});

export default Eleve;