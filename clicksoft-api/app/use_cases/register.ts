import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import { Exception } from '@adonisjs/core/exceptions'
import { UserRepository } from '#repositories/userRepository'

interface RegisterDTO {
  fullName: string
  email: string
  password: string
}

export class Register {
  constructor(private userRepo: UserRepository) {}

  async execute(data: RegisterDTO) {
    // 1. Verifica se existe
    const exists = await this.userRepo.findByEmail(data.email)

    if (exists) {
      throw new Exception('Email already used', { status: 409 })
    }

    // 2. Hash da senha
    const hashedPassword = await hash.make(data.password)

    // 3. Cria usuário
    const user = await this.userRepo.create({
      fullName: data.fullName,
      email: data.email,
      password: hashedPassword,
    })

    // 4. Gera token
    const token = await User.accessTokens.create(user)

    return {
      user,
      token: token.value!.release(),
    }
  }
}
