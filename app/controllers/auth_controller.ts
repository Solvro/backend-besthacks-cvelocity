import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  public async generateToken({ request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    const user = await User.verifyCredentials(email, password)

    if (!user) {
      return response.unauthorized({ error: 'Invalid credentials' })
    }
    const token = await User.accessTokens.create(user)

    return {
      type: 'bearer',
      value: token.value!.release(),
      userId: user.id,
      fullName: user.fullName,
      isCompany: user.isCompany,
    }
  }

  public async register({ request, response }: HttpContext) {
    const { email, password, passwordConfirmation, fullName, isCompany } = request.only([
      'email',
      'password',
      'passwordConfirmation',
      'fullName',
      'isCompany',
    ])

    // Basic validation: check if passwords match
    if (password !== passwordConfirmation) {
      return response.badRequest({ error: 'Passwords do not match' })
    }

    // Check if email is already taken
    const existingUser = await User.findBy('email', email)
    if (existingUser) {
      return response.badRequest({ error: 'Email already in use' })
    }

    // Create the new user
    const newUser = await User.create({ email, password, fullName, isCompany })

    // Generate a token for the newly registered user
    const token = await User.accessTokens.create(newUser)

    return {
      type: 'bearer',
      value: token.value!.release(),
      userId: newUser.id,
      isCompany: newUser.isCompany,
    }
  }
}
