'use strict';

module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert('Classes', [
            { nom: 'Classe A', niveau: 'Primaire', createdAt: new Date(), updatedAt: new Date() },
            { nom: 'Classe B', niveau: 'Primaire', createdAt: new Date(), updatedAt: new Date() },
            { nom: 'Classe C', niveau: 'College', createdAt: new Date(), updatedAt: new Date() },
            { nom: 'Classe D', niveau: 'College', createdAt: new Date(), updatedAt: new Date() },
            { nom: 'Classe E', niveau: 'Lycee', createdAt: new Date(), updatedAt: new Date() }
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('Classes', null, {});
    }
};