import User from '#models/user'

interface UserCreationData {
  fullName: string
  email: string
  password: string
}

export class UserRepository {
  /**
   * Busca um usuário pelo e-mail.
   * @param email O e-mail do usuário.
   * @returns O modelo User ou null.
   */
  async findByEmail(email: string) {
    return User.findBy('email', email)
  }

  /**
   * Cria e salva um novo usuário no banco de dados.
   * @param data Dados para a criação do usuário.
   * @returns O modelo User criado.
   */
  async create(data: UserCreationData) {
    // Nota: O hash da senha deve ser feito ANTES de chamar o Repository.
    // O Repository apenas salva o que recebe.
    const user = await User.create(data)
    return user
  }
}