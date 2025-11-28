import type { HttpContext } from '@adonisjs/core/http'
import { Login } from '#use_cases/login' // Importa o Use Case
import { Register } from '#use_cases/register' // Assume que você criará este
import { UserRepository } from '#repositories/userRepository'

export default class AuthController {
  
  // O seu método de registro precisa ser refatorado também, mas vamos focar no Login
  // Neste exemplo, vou simular que você criou o UseCase de Register
  public async register({ request, response }: HttpContext) {
    const data = request.only(['fullName', 'email', 'password'])

    try {
      const registerUseCase = new Register(new UserRepository()) 
      const result = await registerUseCase.execute(data)
      
      return response.created(result) // Retorna 201 Created
    } catch (error) {
      // Exemplo de tratamento de erro de validação/conflito (e-mail já usado)
      if (error.status === 409) { // 409 Conflict
        return response.status(error.status || 500).send({ error: error.message })
      }
      return response.internalServerError(error)
    }
  }

  /**
   * Login (Refatorado para chamar o Use Case)
   */
  public async login({ request, response }: HttpContext) {
    const data = request.only(['email', 'password'])

    try {
      // 1. Instancia o Use Case
      const loginUseCase = new Login() 
      
      // 2. Chama a regra de negócio
      const result = await loginUseCase.execute(data)

      // 3. Retorna o resultado de sucesso (200 OK)
      return response.ok(result)
      
    } catch (error) {
      // 4. Trata erros lançados pelo Use Case (e.g., UnauthorizedException)
      if (error.status === 401) {
        return response.unauthorized({ error: 'Invalid credentials' })
      }
      
      // Para qualquer outro erro não tratado no Use Case (500 Internal Server Error)
      return response.internalServerError({ error: 'An unexpected error occurred' })
    }
  }
}