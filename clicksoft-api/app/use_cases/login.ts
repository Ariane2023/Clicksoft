import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import { Exception } from '@adonisjs/core/exceptions'


interface LoginDTO {
  email: string
  password: string
}

export class Login {
  async execute(data: LoginDTO) {
    const user = await User.findBy('email', data.email)
    
    if (!user) {
      throw new Exception('Invalid credentials')
    }

    const isValid = await hash.verify(user.password, data.password)

    if (!isValid) {
      throw new Exception('Invalid credentials', { status: 401 })
    }

    const token = await User.accessTokens.create(user)

    return {
      user,
      token: token.value!.release(),
    }
  }
}
