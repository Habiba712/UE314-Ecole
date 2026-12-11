'use strict';

module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert('Eleves', [
            {
                nom: 'Smith',
                prenom: 'John',
                dateNaissance: '2010-05-12',
                classeId: 1,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                nom: 'Brown',
                prenom: 'Sarah',
                dateNaissance: '2011-03-20',
                classeId: 1,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                nom: 'Martin',
                prenom: 'Adam',
                dateNaissance: '2009-08-15',
                classeId: 2,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                nom: 'Wilson',
                prenom: 'Emma',
                dateNaissance: '2010-11-02',
                classeId: 3,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                nom: 'Taylor',
                prenom: 'Lucas',
                dateNaissance: '2008-04-25',
                classeId: 4,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('Eleves', null, {});
    }
};