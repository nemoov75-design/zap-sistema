/**
 * ZapAuto - Rotas
 * Define todas as rotas da aplicação
 */

const express     = require('express');
const router      = express.Router();

const { requireAuth }             = require('../middleware/authMiddleware');
const dashboardController         = require('../controllers/dashboardController');
const rulesController             = require('../controllers/rulesController');
const whatsappController          = require('../controllers/whatsappController');
const logsController              = require('../controllers/logsController');
const conversationsController     = require('../controllers/conversationsController');

// Redireciona /login para home
router.get('/login',  (req, res) => res.redirect('/'));
router.get('/logout', (req, res) => res.redirect('/'));

// Dashboard (página inicial)
router.get('/', dashboardController.getDashboard);

// Conexão WhatsApp
router.get( '/connection',     whatsappController.getConnection);
router.post('/api/connect',    whatsappController.connect);
router.post('/api/disconnect', whatsappController.disconnect);
router.get( '/api/status',     whatsappController.getStatus);

// Regras de resposta automática
router.get(   '/rules',            rulesController.getRules);
router.post(  '/rules',            rulesController.createRule);
router.get(   '/rules/:id',        rulesController.getRule);
router.post(  '/rules/:id',        rulesController.updateRule);
router.post(  '/rules/:id/delete', rulesController.deleteRule);
router.post(  '/rules/:id/toggle', rulesController.toggleRule);

// Envio manual
router.get( '/send', whatsappController.getSend);
router.post('/send', whatsappController.postSend);

// Logs
router.get( '/logs',       logsController.getLogs);
router.post('/logs/clear', logsController.clearLogs);

// Conversas
router.get( '/conversations',              conversationsController.getConversations);
router.post('/api/history/:number',        conversationsController.fetchHistory);

module.exports = router;
