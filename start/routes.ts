import router from '@adonisjs/core/services/router'
import AutoSwagger from 'adonis-autoswagger'
import swagger from '#config/swagger'
import { middleware } from '#start/kernel'

import AuthController from '#controllers/auth_controller'
const UsersController = () => import('#controllers/users_controller')
const CvsController = () => import('#controllers/cvs_controller')
const OffersController = () => import('#controllers/offers_controller')
const TagsController = () => import('#controllers/tags_controller')
const SkillsController = () => import('#controllers/skills_controller')
const ChatsController = () => import('#controllers/chats_controller')
const CompanyProfileController = () => import('#controllers/company_profiles_controller')
const MessageController = () => import('#controllers/messages_controller')
const SwipesController = () => import('#controllers/swipes_controller')

router.get('/swagger', async () => {
  return AutoSwagger.default.docs(router.toJSON(), swagger)
})

router.get('/docs', async () => {
  return AutoSwagger.default.ui('/swagger', swagger)
})

router.post('/auth/token', new AuthController().generateToken).prefix('/api/v1')
router.post('/auth/register', new AuthController().register).prefix('/api/v1')

router
  .group(() => {
    router.resource('users', UsersController).only(['index', 'store', 'show'])
    router.resource('cvs', CvsController).only(['index', 'store', 'show'])
    router.resource('offers', OffersController).only(['index', 'store', 'show'])
    router.resource('tags', TagsController).only(['index', 'store', 'show'])
    router.resource('skills', SkillsController).only(['index', 'store', 'show'])
    router.resource('chats', ChatsController).only(['index', 'store', 'show'])
    router.resource('company_profiles', CompanyProfileController).only(['index', 'store', 'show'])
    router.resource('messages', MessageController).only(['index', 'store', 'show'])
    router.resource('swipes', SwipesController).only(['index', 'store', 'show'])

    router.get('/offers/explore', [OffersController, 'explore'])
  })
  .use(middleware.auth({ guards: ['api'] }))
  .prefix('/api/v1')
