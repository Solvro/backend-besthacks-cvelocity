import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'

export default class extends BaseSeeder {
  async run() {
    await User.createMany([
      {
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        password: await hash.make('password123'), // Hashing the password
        isCompany: false,
      },
      {
        fullName: 'Company A',
        email: 'company.a@example.com',
        password: await hash.make('companypass'), // Hashing the password
        isCompany: true,
      },
      {
        fullName: 'Jane Smith',
        email: 'jane.smith@example.com',
        password: await hash.make('jane123'), // Hashing the password
        isCompany: false,
      },
    ])
  }
}
