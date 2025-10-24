'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('roles', [
      { name: 'SuperAdmin', created_at: new Date(), updated_at: new Date() },
      { name: 'Admin', created_at: new Date(), updated_at: new Date() },
      { name: 'Staff', created_at: new Date(), updated_at: new Date() },
      { name: 'Teacher', created_at: new Date(), updated_at: new Date() },
      { name: 'Guardian', created_at: new Date(), updated_at: new Date() },
      { name: 'Student', created_at: new Date(), updated_at: new Date() },
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('roles', null, {});
  }
};
