'use strict';
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash('password', saltRounds);

    const superAdminRole = await queryInterface.sequelize.query(
      `SELECT id from ROLES where name = 'SuperAdmin'`, { type: queryInterface.sequelize.QueryTypes.SELECT }
    );

    if (!superAdminRole || superAdminRole.length === 0) {
      throw new Error('SuperAdmin role not found. Please seed roles first.');
    }

    const superAdminRoleId = superAdminRole[0].id;

    const users = await queryInterface.bulkInsert('users', [{
      email: 'superadmin@guardianescolar.com',
      password_hash: passwordHash,
      first_name: 'Super',
      last_name: 'Admin',
      status: 'active',
      type: 'super_admin',
      created_at: new Date(),
      updated_at: new Date()
    }], { returning: ['id'] });

    const superAdminUserId = users[0].id;

    await queryInterface.bulkInsert('user_roles', [{
      user_id: superAdminUserId,
      role_id: superAdminRoleId
    }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', { email: 'superadmin@guardianescolar.com' }, {});
  }
};
