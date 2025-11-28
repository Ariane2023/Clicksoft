
import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'
import ParticipantController from '#controllers/participants_controller'
import OrganizerController from '#controllers/organizers_controller'
import EventsController from '#controllers/events_controller'


router.get('/', async () => {
  return {
    hello: 'world',
  }
})
router.group(() => {
  router.post('/register', [AuthController, 'register'])
  router.post('/login', [AuthController, 'login'])
}).prefix('auth')

router.group(() => {
  router.post('/', [ParticipantController, 'store'])          // cria participante
  router.put('/', [ParticipantController, 'update'])          // edita participante logado
  router.get('/events', [ParticipantController, 'myEvents'])  // lista eventos do participante
  router.delete('/events/:eventId', [ParticipantController, 'cancelEnrollment'])
}).prefix('participants')

router.group(() => {
  router.post('/', [OrganizerController, 'store'])               // RF06
  router.post('/events', [OrganizerController, 'createEvent'])   // RF07
  router.put('/events/:id', [OrganizerController, 'updateEvent']) // RF08
  router.delete('/events/:id', [OrganizerController, 'deleteEvent']) // RF09
  router.get('/events/:id/participants', [OrganizerController, 'listParticipants']) // RF10
}).prefix('organizers')

router.group(() => {
  router.get('/', [EventsController, 'index'])              // lista eventos
  router.get('/:id', [EventsController, 'show'])           // detalhes de um evento
  router.post('/:id/enroll', [EventsController, 'enroll']) // inscrever no evento
}).prefix('events')