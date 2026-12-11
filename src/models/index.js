import Classe from './Classe.js';
import Eleve from './Eleve.js';

Classe.hasMany(Eleve, {
    foreignKey: 'classeId',
    as: 'eleves',
    onDelete: 'CASCADE'
});

Eleve.belongsTo(Classe, {
    foreignKey: 'classeId',
    as: 'classe'
});

export { Classe, Eleve };