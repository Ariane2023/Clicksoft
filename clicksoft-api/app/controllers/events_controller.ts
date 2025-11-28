import type { HttpContext } from '@adonisjs/core/http'
import Event from '#models/event'
import Enrollment from '#models/enrollment'

export default class EventsController {
  // Lista todos os eventos (aberto ao público)
  public async index() {
    return Event.all()
  }

  // Inscrever participante em um evento
  public async enroll({ auth, params, response }: HttpContext) {
    const user = await auth.getUserOrFail()
    const event = await Event.findOrFail(params.id)

    // RN01 - Capacidade
    const count = await Enrollment.query()
      .where('event_id', event.id)
      .count('* as total')

    const total = Number(count[0].$extras.total)

    if (total >= event.capacity) {
      return response.badRequest({ error: 'Evento lotado' })
    }

    // RN02 - Conflito de horário: mesmo dia e hora
    const hasConflict = await Enrollment.query()
      .where('participant_id', user.id)
      .preload('event')
      .whereHas('event', (q) => {
        q.where('date', event.date)
      })
      .first()

    if (hasConflict) {
      return response.badRequest({ error: 'Conflito de horário' })
    }

    // RN03 - Já inscrito nesse evento
    const already = await Enrollment.query()
      .where('participant_id', user.id)
      .where('event_id', event.id)
      .first()

    if (already) {
      return response.badRequest({ error: 'Já inscrito neste evento' })
    }

    // Criar inscrição
    const enrollment = await Enrollment.create({
      participantId: user.id,
      eventId: event.id,
    })

    return enrollment
  }

  // Detalhes do evento (opcional)
  public async show({ params }: HttpContext) {
    const event = await Event.findOrFail(params.id)
    return event
  }
}
