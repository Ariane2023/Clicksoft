import type { HttpContext } from '@adonisjs/core/http'
import Participant from '#models/participant'

export default class ParticipantController {
  // RF02 - Criar participante
  public async store({ request }: HttpContext) {
    const data = request.only(['name', 'email', 'cpf'])
    const participant = await Participant.create(data)
    return participant
  }

  // RF03 - Editar participante logado
  public async update({ auth, request }: HttpContext) {
    const authUser = await auth.getUserOrFail()
    const user = await Participant.findByOrFail('email', authUser.email)

    user.name = request.input('name', user.name)
    user.email = request.input('email', user.email)
    user.cpf = request.input('cpf', user.cpf)

    await user.save()

    return user
  }

  // RF04 - Ver inscritos do usuário
  public async myEvents({ auth }: HttpContext) {
    const authUser = await auth.getUserOrFail()
    const user = await Participant.findByOrFail('email', authUser.email)

    const events = await user.related('enrollments').query().preload('event')
    return events
  }

  // RF05 - Cancelar inscrição
  public async cancelEnrollment({ auth, params }: HttpContext) {
    const authUser = await auth.getUserOrFail()
    const user = await Participant.findByOrFail('email', authUser.email)

    const enrollment = await user
      .related('enrollments')
      .query()
      .where('event_id', params.eventId)
      .firstOrFail()

    await enrollment.delete()

    return { message: 'Inscrição cancelada com sucesso' }
  }
}


