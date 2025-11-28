import type { HttpContext } from '@adonisjs/core/http'
import Organizer from '#models/organizer'
import Event from '#models/event'
import Enrollment from '#models/enrollment'

export default class OrganizerController {
  // RF06 - Criar organizador
  public async store({ request }: HttpContext) {
    const data = request.only(['name', 'email'])
    const organizer = await Organizer.create(data)
    return organizer
  }

  // RF07 - Criar evento
  public async createEvent({ auth, request }: HttpContext) {
    const organizer = await auth.getUserOrFail()

    const data = request.only(['name', 'date', 'location', 'capacity'])

    const event = await Event.create({
      ...data,
      organizerId: organizer.id,
    })

    return event
  }

  // RF08 - Editar evento
  public async updateEvent({ auth, request, params, response }: HttpContext) {
    const organizer = await auth.getUserOrFail()

    const event = await Event.findOrFail(params.id)

    // RN04 - Ownership
    if (event.organizerId !== organizer.id) {
      return response.forbidden({ error: 'Não autorizado' })
    }

    event.merge(request.only(['name', 'date', 'location', 'capacity']))
    await event.save()

    return event
  }

  // RF09 - Excluir evento
  public async deleteEvent({ auth, params, response }: HttpContext) {
    const organizer = await auth.getUserOrFail()

    const event = await Event.findOrFail(params.id)

    if (event.organizerId !== organizer.id) {
      return response.forbidden({ error: 'Não autorizado' })
    }

    const hasEnrollments = await Enrollment.query()
      .where('event_id', event.id)
      .first()

    if (hasEnrollments) {
      return response.badRequest({
        error: 'Evento possui inscrições e não pode ser deletado',
      })
    }

    await event.delete()

    return { message: 'Evento deletado com sucesso' }
  }

  // RF10 - Ver participantes do evento
  public async listParticipants({ auth, params, response }: HttpContext) {
    const organizer = await auth.getUserOrFail()

    const event = await Event.findOrFail(params.id)

    if (event.organizerId !== organizer.id) {
      return response.forbidden({ error: 'Não autorizado' })
    }

    const participants = await event.related('enrollments').query().preload('participant')

    return participants
  }
}
